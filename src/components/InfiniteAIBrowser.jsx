/**
 * InfiniteAIBrowser Component
 * 
 * React component that provides an infinite AI-powered browsing experience.
 * Every clickable element generates a new contextually appropriate website,
 * creating an endless rabbit hole of AI-generated content.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { InfiniteAIGenerator } from '../services/infinite-ai-generator.js';

const InfiniteAIBrowser = () => {
    const [currentWebsite, setCurrentWebsite] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [history, setHistory] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [clickCount, setClickCount] = useState(0);
    const [urlDisplay, setUrlDisplay] = useState('ai-internet://welcome');
    
    const generatorRef = useRef(null);
    const containerRef = useRef(null);

    // Initialize the AI generator
    useEffect(() => {
        generatorRef.current = new InfiniteAIGenerator();
        loadInitialWebsite();
    }, []);

    // Load the initial welcome website
    const loadInitialWebsite = () => {
        const welcomeWebsite = generateWelcomeWebsite();
        setCurrentWebsite(welcomeWebsite);
        addToHistory(welcomeWebsite, 'Initial Load');
        setUrlDisplay('ai-internet://welcome');
    };

    // Generate the welcome website
    const generateWelcomeWebsite = () => ({
        html: `
            <div class="gradient-bg min-h-screen flex items-center justify-center">
                <div class="max-w-4xl mx-auto text-center text-white p-8">
                    <h1 class="text-6xl font-bold mb-6">Welcome to the Infinite AI Internet</h1>
                    <p class="text-xl mb-8">Every click generates a new AI-powered website. Explore endlessly!</p>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div data-context="tech startup" class="clickable-element bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 transition-all cursor-pointer">
                            <div class="text-3xl mb-2">💻</div>
                            <div class="font-semibold">Tech Startup</div>
                        </div>
                        <div data-context="restaurant" class="clickable-element bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 transition-all cursor-pointer">
                            <div class="text-3xl mb-2">🍕</div>
                            <div class="font-semibold">Restaurant</div>
                        </div>
                        <div data-context="design agency" class="clickable-element bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 transition-all cursor-pointer">
                            <div class="text-3xl mb-2">🎨</div>
                            <div class="font-semibold">Design Agency</div>
                        </div>
                        <div data-context="e-commerce" class="clickable-element bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 transition-all cursor-pointer">
                            <div class="text-3xl mb-2">🛍️</div>
                            <div class="font-semibold">E-commerce</div>
                        </div>
                    </div>
                    <div class="space-y-4">
                        <div data-context="learn more about ai" class="clickable-element bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all cursor-pointer inline-block">
                            Learn More About AI
                        </div>
                        <div data-context="contact us" class="clickable-element bg-transparent border-2 border-white hover:bg-white hover:text-purple-600 text-white px-8 py-3 rounded-lg font-semibold transition-all cursor-pointer inline-block ml-4">
                            Contact Us
                        </div>
                    </div>
                </div>
            </div>
        `,
        businessName: 'AI Internet Portal',
        businessType: 'welcome',
        category: 'portal',
        timestamp: Date.now()
    });

    // Add website to history
    const addToHistory = (website, clickedText) => {
        setHistory(prev => {
            // Remove any forward history if we're not at the end
            const newHistory = currentIndex < prev.length - 1 
                ? prev.slice(0, currentIndex + 1) 
                : prev;
            
            return [...newHistory, { website, clickedText, timestamp: Date.now() }];
        });
        setCurrentIndex(prev => prev + 1);
    };

    // Update URL display based on business type
    const updateUrlDisplay = (businessType) => {
        const domain = businessType.replace(/\s+/g, '-').toLowerCase();
        setUrlDisplay(`ai-internet://${domain}.ai`);
    };

    // Show loading state
    const showLoading = (message) => {
        setLoadingMessage(message);
        setIsLoading(true);
    };

    // Hide loading state
    const hideLoading = () => {
        setIsLoading(false);
        setLoadingMessage('');
    };

    // Generate new website based on context
    const generateWebsite = useCallback(async (element, explicitContext = null) => {
        if (!generatorRef.current) return;

        const context = explicitContext || element.getAttribute('data-context') || element.textContent;
        const businessType = generatorRef.current.analyzeContext(element, history);
        
        showLoading(`Generating ${businessType} website...`);
        
        try {
            // Simulate AI generation delay for realism
            await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));
            
            const website = await generatorRef.current.generateWebsite(businessType, context, history);
            
            setCurrentWebsite(website);
            addToHistory(website, element.textContent || context);
            updateUrlDisplay(businessType);
            setClickCount(prev => prev + 1);
            
            // Scroll to top of new content
            if (containerRef.current) {
                containerRef.current.scrollTop = 0;
            }
            
        } catch (error) {
            console.error('Error generating website:', error);
            // Fallback to a generic error page
            const errorWebsite = generateErrorWebsite();
            setCurrentWebsite(errorWebsite);
        } finally {
            hideLoading();
        }
    }, [history]);

    // Generate error website
    const generateErrorWebsite = () => ({
        html: `
            <div class="min-h-screen bg-red-50 flex items-center justify-center">
                <div class="text-center p-8">
                    <div class="text-6xl mb-6">⚠️</div>
                    <h1 class="text-3xl font-bold text-red-600 mb-4">Generation Error</h1>
                    <p class="text-gray-600 mb-6">Something went wrong while generating the website.</p>
                    <div data-context="try again" class="clickable-element bg-red-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-red-700">
                        Try Again
                    </div>
                </div>
            </div>
        `,
        businessName: 'Error Page',
        businessType: 'error',
        category: 'error',
        timestamp: Date.now()
    });

    // Handle clicks on clickable elements
    const handleClick = useCallback(async (event) => {
        const clickableElement = event.target.closest('.clickable-element');
        
        if (clickableElement) {
            event.preventDefault();
            event.stopPropagation();
            
            // Prevent double clicks during loading
            if (isLoading) return;
            
            await generateWebsite(clickableElement);
        }
    }, [generateWebsite, isLoading]);

    // Set up click listeners when website content changes
    useEffect(() => {
        if (currentWebsite && containerRef.current) {
            const container = containerRef.current;
            container.addEventListener('click', handleClick);
            
            return () => {
                container.removeEventListener('click', handleClick);
            };
        }
    }, [currentWebsite, handleClick]);

    // Navigation functions
    const goBack = () => {
        if (currentIndex > 0) {
            const newIndex = currentIndex - 1;
            const historyItem = history[newIndex];
            if (historyItem) {
                setCurrentWebsite(historyItem.website);
                setCurrentIndex(newIndex);
                updateUrlDisplay(historyItem.website.businessType);
            }
        }
    };

    const goForward = () => {
        if (currentIndex < history.length - 1) {
            const newIndex = currentIndex + 1;
            const historyItem = history[newIndex];
            if (historyItem) {
                setCurrentWebsite(historyItem.website);
                setCurrentIndex(newIndex);
                updateUrlDisplay(historyItem.website.businessType);
            }
        }
    };

    const refresh = () => {
        if (currentWebsite) {
            generateWebsite({ textContent: 'refresh', getAttribute: () => currentWebsite.businessType });
        }
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.ctrlKey || event.metaKey) {
                switch (event.key) {
                    case 'ArrowLeft':
                        event.preventDefault();
                        goBack();
                        break;
                    case 'ArrowRight':
                        event.preventDefault();
                        goForward();
                        break;
                    case 'r':
                        event.preventDefault();
                        refresh();
                        break;
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentIndex, history, currentWebsite]);

    return (
        <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
            {/* Loading Overlay */}
            {isLoading && (
                <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 fade-in">
                    <div className="modern-card p-8 text-center max-w-md mx-4 slide-up">
                        <div className="mb-6">
                            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-infinity flex items-center justify-center loading-spin">
                                <div className="w-6 h-6 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-gradient">Generating AI Website...</h3>
                        <p className="text-slate-600 mb-2">{loadingMessage}</p>
                        <div className="mt-4 text-sm text-slate-500">
                            Creating unique experiences just for you...
                        </div>
                        <div className="mt-4 w-full bg-slate-200 rounded-full h-1">
                            <div className="h-1 bg-gradient-infinity rounded-full animate-pulse" style={{ width: '70%' }}></div>
                        </div>
                    </div>
                </div>
            )}

            {/* Browser Navigation Bar */}
            <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-white/20 p-4 flex-shrink-0">
                <div className="flex items-center space-x-4">
                    <div className="flex space-x-2">
                        <button
                            onClick={goBack}
                            disabled={currentIndex <= 0}
                            className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 disabled:hover:scale-100"
                            title="Go Back (Ctrl+←)"
                        >
                            <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                            </svg>
                        </button>
                        <button
                            onClick={goForward}
                            disabled={currentIndex >= history.length - 1}
                            className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 disabled:hover:scale-100"
                            title="Go Forward (Ctrl+→)"
                        >
                            <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        <button
                            onClick={refresh}
                            className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 transition-all duration-200 hover:scale-105"
                            title="Refresh (Ctrl+R)"
                        >
                            <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                            </svg>
                        </button>
                    </div>
                    
                    {/* URL Bar */}
                    <div className="flex-1 bg-slate-100/50 backdrop-blur-sm rounded-xl px-5 py-3 border border-slate-200/50">
                        <div className="flex items-center space-x-3">
                            <div className="flex space-x-1">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <span className="text-slate-600 text-sm font-mono flex-1">{urlDisplay}</span>
                            <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></div>
                        </div>
                    </div>
                    
                    {/* Statistics */}
                    <div className="flex space-x-4">
                        <div className="bg-infinity-purple/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-infinity-purple/20">
                            <span className="text-sm text-slate-600">Clicks:</span>
                            <span className="ml-2 font-bold text-infinity-purple">{clickCount}</span>
                        </div>
                        <div className="bg-infinity-indigo/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-infinity-indigo/20">
                            <span className="text-sm text-slate-600">Sites:</span>
                            <span className="ml-2 font-bold text-infinity-indigo">{history.length}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Website Content Container */}
            <div 
                ref={containerRef}
                className="flex-1 overflow-auto custom-scrollbar"
                style={{ 
                    scrollBehavior: 'smooth'
                }}
            >
                {currentWebsite && (
                    <div 
                        dangerouslySetInnerHTML={{ __html: currentWebsite.html }}
                        className="min-h-full fade-in"
                    />
                )}
            </div>

            {/* Floating Action Button */}
            <div className="fixed bottom-6 right-6 z-40">
                <button
                    onClick={refresh}
                    className="w-14 h-14 bg-gradient-infinity rounded-full shadow-glow hover:shadow-glow-lg transform hover:scale-110 transition-all duration-300 flex items-center justify-center group"
                    title="Generate New Website"
                >
                    <svg className="w-6 h-6 text-white group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                    </svg>
                </button>
            </div>

            {/* Debug Info (only in development) */}
            {process.env.NODE_ENV === 'development' && (
                <div className="fixed bottom-4 left-4 glass text-white p-3 rounded-xl text-xs z-30 border border-white/20">
                    <div className="space-y-1">
                        <div><span className="text-slate-300">Business:</span> <span className="text-white font-medium">{currentWebsite?.businessType}</span></div>
                        <div><span className="text-slate-300">Category:</span> <span className="text-white font-medium">{currentWebsite?.category}</span></div>
                        <div><span className="text-slate-300">History:</span> <span className="text-white font-medium">{currentIndex + 1}/{history.length}</span></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InfiniteAIBrowser;