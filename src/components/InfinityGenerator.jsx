import React, { useState, useEffect } from 'react';
import useInfinityStore from '../store/useInfinityStore';
import aiService from '../services/aiService';

/**
 * Simple icon components to replace lucide-react
 */
const Loader2 = () => (
  <div className="animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
);

const Infinity = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.6 6.62c-1.44 0-2.8.56-3.77 1.53L12 10.66 10.48 9.14A5.37 5.37 0 0 0 6.62 7.56c-2.94 0-5.34 2.4-5.34 5.34s2.4 5.34 5.34 5.34c1.44 0 2.8-.56 3.77-1.53L12 14.19l1.52 1.52a5.37 5.37 0 0 0 3.77 1.53c2.94 0 5.34-2.4 5.34-5.34s-2.4-5.34-5.34-5.34zM6.62 16.64c-2.02 0-3.64-1.62-3.64-3.64s1.62-3.64 3.64-3.64c.96 0 1.86.37 2.53 1.05L10.66 12l-1.51 1.51A3.53 3.53 0 0 1 6.62 16.64zm11.98 0c-.96 0-1.86-.37-2.53-1.05L13.34 12l1.51-1.51a3.53 3.53 0 0 1 2.53-1.05c2.02 0 3.64 1.62 3.64 3.64s-1.62 3.64-3.64 3.64z"/>
  </svg>
);

const ExternalLink = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
  </svg>
);

const RotateCcw = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 4v6h6M23 20v-6h-6"/>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/>
  </svg>
);

const BarChart3 = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 13l4-4 4 4 10-10M3 21h18"/>
  </svg>
);

/**
 * Main component that generates and displays infinite website pages
 */
const InfinityGenerator = () => {
  const {
    currentPage,
    isLoading,
    error,
    currentDepth,
    setCurrentPage,
    setLoading,
    setError,
    getNavigationContext,
    startNewJourney,
    getJourneyStats,
    reset
  } = useInfinityStore();

  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    // Start a new journey on component mount
    if (!currentPage && currentDepth === 0) {
      startNewJourney();
    }
  }, []);

  /**
   * Generate a new page with AI
   */
  const generatePage = async (context = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const navigationContext = getNavigationContext();
      const mergedContext = { ...navigationContext, ...context };
      
      const newPage = await aiService.generatePage(mergedContext);
      setCurrentPage(newPage);
      
      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    } catch (err) {
      setError('Failed to generate page. Please try again.');
      console.error('Page generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle navigation button clicks
   */
  const handleNavigation = (navItem) => {
    generatePage({
      pageType: navItem.type,
      contextHint: navItem.context
    });
  };

  /**
   * Start completely new journey
   */
  const handleNewJourney = () => {
    reset();
    startNewJourney();
    generatePage();
  };

  /**
   * Render the current page content
   */
  const renderPageContent = () => {
    if (!currentPage) return null;

    const { title, content, metadata } = currentPage;
    
    return (
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {title}
          </h1>
          {metadata?.description && (
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {metadata.description}
            </p>
          )}
        </header>

        {/* Hero Section */}
        {content.hero && (
          <section 
            className="mb-12 rounded-lg overflow-hidden"
            dangerouslySetInnerHTML={{ __html: content.hero }}
          />
        )}

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <main className={`${content.sidebar ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: content.main }}
            />
          </main>

          {/* Sidebar */}
          {content.sidebar && (
            <aside className="lg:col-span-1">
              <div 
                className="bg-gray-50 rounded-lg p-6 sticky top-4"
                dangerouslySetInnerHTML={{ __html: content.sidebar }}
              />
            </aside>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render navigation buttons
   */
  const renderNavigation = () => {
    if (!currentPage?.navigation) return null;

    return (
      <nav className="mt-16 max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold text-center mb-8 text-gray-800">
          Continue Your Journey
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPage.navigation.map((navItem, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(navItem)}
              disabled={isLoading}
              className="group bg-white hover:bg-blue-50 border-2 border-blue-200 hover:border-blue-400 rounded-xl p-6 text-left transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-start space-x-3">
                <ExternalLink className="w-5 h-5 text-blue-600 mt-1 group-hover:text-blue-700" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-900">
                    {navItem.label}
                  </h4>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700">
                    {navItem.context}
                  </p>
                  <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {navItem.type}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </nav>
    );
  };

  /**
   * Render journey statistics
   */
  const renderStats = () => {
    const stats = getJourneyStats();
    
    return (
      <div className="bg-gray-900 text-white rounded-xl p-6 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-400">{stats.totalPages}</div>
            <div className="text-sm text-gray-300">Pages Explored</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400">{stats.uniqueTypes}</div>
            <div className="text-sm text-gray-300">Content Types</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-400">{Math.round(stats.diversityScore)}</div>
            <div className="text-sm text-gray-300">Diversity Score</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-400">
              {Math.round(stats.averageTimePerPage / 1000)}s
            </div>
            <div className="text-sm text-gray-300">Avg. Time/Page</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Top Controls */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Infinity className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-semibold text-gray-900">
              Infinity Loop
            </span>
            {currentDepth > 0 && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                Depth: {currentDepth}
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowStats(!showStats)}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              title="Toggle Statistics"
            >
              <BarChart3 className="w-5 h-5 text-gray-600" />
            </button>
            
            <button
              onClick={handleNewJourney}
              disabled={isLoading}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Journey</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics */}
        {showStats && renderStats()}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-red-800">{error}</p>
            <button
              onClick={() => generatePage()}
              className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-16">
            <div className="w-12 h-12 mx-auto mb-4">
              <Loader2 />
            </div>
            <p className="text-xl text-gray-600 mb-2">Generating your next page...</p>
            <p className="text-sm text-gray-500">This may take a few moments</p>
          </div>
        )}

        {/* Welcome State - First Page */}
        {!currentPage && !isLoading && (
          <div className="text-center py-16">
            <Infinity className="w-20 h-20 text-blue-600 mx-auto mb-8" />
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Welcome to the Infinity Loophole
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Click the button below to begin your infinite journey through AI-generated websites. 
              Each page leads to more pages, creating endless exploration possibilities.
            </p>
            <button
              onClick={() => generatePage()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105"
            >
              Start Your Journey
            </button>
          </div>
        )}

        {/* Generated Page Content */}
        {currentPage && !isLoading && (
          <>
            {renderPageContent()}
            {renderNavigation()}
          </>
        )}
      </div>
    </div>
  );
};

export default InfinityGenerator;