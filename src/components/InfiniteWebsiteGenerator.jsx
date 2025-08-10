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
    <div className="min-h-screen bg-gradient-infinity">
      {/* Top Controls - Only shown during loading or for metrics */}
      {(isGenerating || showMetrics || error || !currentWebsite) && (
        <div className="sticky top-0 bg-white/90 backdrop-blur-lg shadow-lg border-b border-white/20 p-4 z-50">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="text-3xl text-infinity-purple animate-bounce-subtle">∞</div>
                <div className="text-xl font-bold text-slate-800">Infinite Websites</div>
                {generationCountRef.current > 0 && (
                  <div className="bg-infinity-purple text-white px-3 py-1 rounded-full text-sm font-medium">
                    #{generationCountRef.current}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowMetrics(!showMetrics)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-all duration-200 hover:scale-105"
                title="Toggle Metrics"
              >
                <span className="text-lg">📊</span>
              </button>
              
              <button
                onClick={() => generateWebsite()}
                disabled={isGenerating}
                className="btn-modern disabled:opacity-50 disabled:transform-none disabled:shadow-none"
              >
                {isGenerating ? '⏳ Generating...' : '🎲 Generate New Site'}
              </button>
              
              <button
                onClick={startNewJourney}
                className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium transition-all duration-200 hover:scale-105"
                title="Start Fresh Journey"
              >
                🔄 New Journey
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Dashboard */}
      {showMetrics && (
        <div className="glass text-white p-6 m-4 rounded-xl border border-white/20 max-w-6xl mx-auto fade-in">
          <h3 className="text-2xl font-bold mb-4 text-gradient">Generation Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-infinity-purple mb-1">{metrics.totalGenerated || 0}</div>
              <div className="text-sm text-slate-300">Websites Generated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-infinity-indigo mb-1">{Math.round(metrics.averageGenerationTime || 0)}ms</div>
              <div className="text-sm text-slate-300">Avg Generation Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-infinity-blue mb-1">{Math.round(metrics.cacheHitRate || 0)}%</div>
              <div className="text-sm text-slate-300">Cache Hit Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-infinity-light-blue mb-1">{generationHistory.length}</div>
              <div className="text-sm text-slate-300">Session Length</div>
            </div>
          </div>
          {metrics.lastGeneration && (
            <div className="mt-6 p-4 bg-white/10 rounded-lg">
              <h4 className="text-lg font-semibold mb-2">Last Generation</h4>
              <p className="text-slate-200">
                <span className="font-semibold text-white">{metrics.lastGeneration.businessType}</span>
                <span className="text-slate-300"> ({metrics.lastGeneration.subtype}) - </span>
                <span className="text-slate-300">{metrics.lastGeneration.totalPages} pages - </span>
                <span className="text-slate-300">{metrics.lastGeneration.time}ms</span>
                {metrics.lastGeneration.cached && <span className="text-green-300"> (cached)</span>}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 m-4 rounded-lg flex justify-between items-center max-w-4xl mx-auto slide-up">
          <p className="flex items-center space-x-2">
            <span className="text-xl">⚠️</span>
            <span>{error}</span>
          </p>
          <button 
            onClick={() => generateWebsite()} 
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Loading State */}
      {isGenerating && (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-white text-center p-8">
          <div className="mb-8">
            <div className="w-24 h-24 border-4 border-white/30 border-t-white rounded-full loading-spin mx-auto"></div>
          </div>
          <h2 className="text-4xl font-bold mb-8 text-gradient">Creating Your Complete Business Website...</h2>
          <div className="space-y-4 max-w-md w-full">
            <div className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg glass slide-up">
              <span className="text-2xl">🏢</span>
              <span className="text-lg">Generating business identity...</span>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg glass slide-up" style={{ animationDelay: '0.1s' }}>
              <span className="text-2xl">🎨</span>
              <span className="text-lg">Designing website layout...</span>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg glass slide-up" style={{ animationDelay: '0.2s' }}>
              <span className="text-2xl">📝</span>
              <span className="text-lg">Creating authentic content...</span>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg glass slide-up" style={{ animationDelay: '0.3s' }}>
              <span className="text-2xl">🔗</span>
              <span className="text-lg">Building functional pages...</span>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg glass slide-up" style={{ animationDelay: '0.4s' }}>
              <span className="text-2xl">⚡</span>
              <span className="text-lg">Adding interactive features...</span>
            </div>
          </div>
          <p className="text-xl mt-8 max-w-2xl leading-relaxed text-white/90">
            Every button will work, every link will lead somewhere meaningful
          </p>
        </div>
      )}

      {/* Welcome State */}
      {!currentWebsite && !isGenerating && (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-white text-center p-8">
          <div className="text-8xl mb-8 opacity-90 animate-bounce-subtle">∞</div>
          <h1 className="text-5xl font-bold mb-6 text-gradient">Welcome to Infinite Websites</h1>
          <p className="text-xl max-w-3xl mb-12 leading-relaxed text-white/90">
            Experience complete, functional business websites where every button works and every link leads somewhere meaningful. 
            Each site is a fully self-contained experience with working forms, shopping carts, booking systems, and more.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 max-w-4xl">
            <div className="flex items-center space-x-3 p-4 glass rounded-lg">
              <span className="text-2xl">🛒</span>
              <span className="text-lg">Functional shopping carts</span>
            </div>
            <div className="flex items-center space-x-3 p-4 glass rounded-lg">
              <span className="text-2xl">📅</span>
              <span className="text-lg">Working booking systems</span>
            </div>
            <div className="flex items-center space-x-3 p-4 glass rounded-lg">
              <span className="text-2xl">📧</span>
              <span className="text-lg">Contact forms that submit</span>
            </div>
            <div className="flex items-center space-x-3 p-4 glass rounded-lg">
              <span className="text-2xl">🔄</span>
              <span className="text-lg">Internal page navigation</span>
            </div>
          </div>
          <button
            onClick={() => generateWebsite()}
            className="px-8 py-4 text-xl bg-white text-infinity-purple rounded-2xl font-bold transition-all duration-300 hover:-translate-y-2 hover:shadow-glow-lg"
          >
            Generate Your First Website
          </button>
        </div>
      )}

      {/* Generated Website Display */}
      {currentWebsite && !isGenerating && (
        <div className="fade-in">
          <SelfContainedWebsite 
            websiteData={currentWebsite}
            onExploreAnother={handleExploreAnother}
          />
        </div>
      )}

    </div>
  );
};

export default InfiniteWebsiteGenerator;