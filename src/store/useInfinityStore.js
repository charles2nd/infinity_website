import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Zustand store for managing infinite loop state and context
 */
const useInfinityStore = create(
  persist(
    (set, get) => ({
      // Current state
      currentPage: null,
      isLoading: false,
      error: null,
      
      // Journey tracking
      pageHistory: [],
      currentDepth: 0,
      journeyId: null,
      
      // Context management
      lastPageType: null,
      explorationPath: [],
      visitedTypes: new Set(),
      
      // Loop prevention
      recentPages: [],
      diversityScore: 100,
      maxHistoryLength: 50,
      
      // Actions
      setCurrentPage: (page) => {
        const state = get();
        
        set({
          currentPage: page,
          lastPageType: page?.pageType,
          currentDepth: state.currentDepth + 1,
          pageHistory: [...state.pageHistory.slice(-state.maxHistoryLength), page],
          recentPages: [...state.recentPages.slice(-10), page.pageType],
          visitedTypes: new Set([...state.visitedTypes, page.pageType])
        });
      },
      
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      
      // Journey management
      startNewJourney: () => {
        const journeyId = `journey_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        set({
          journeyId,
          currentPage: null,
          pageHistory: [],
          currentDepth: 0,
          explorationPath: [],
          visitedTypes: new Set(),
          recentPages: [],
          diversityScore: 100,
          error: null
        });
        return journeyId;
      },
      
      // Context analysis
      getNavigationContext: () => {
        const state = get();
        const { currentPage, lastPageType, explorationPath, visitedTypes, recentPages } = state;
        
        return {
          previousPage: currentPage,
          pageType: state.suggestNextPageType(),
          userPath: explorationPath,
          depth: state.currentDepth,
          diversityNeeded: state.calculateDiversityNeed(),
          recentTypes: recentPages,
          exploredTypes: Array.from(visitedTypes)
        };
      },
      
      // Diversity management
      calculateDiversityNeed: () => {
        const state = get();
        const { recentPages, visitedTypes } = state;
        
        // Calculate diversity score based on repetition
        const recentUnique = new Set(recentPages.slice(-5));
        const totalTypes = 7; // Total available page types
        const exploredTypes = visitedTypes.size;
        
        const repetitionPenalty = (5 - recentUnique.size) * 20;
        const explorationBonus = (exploredTypes / totalTypes) * 30;
        
        return Math.max(0, 100 - repetitionPenalty + explorationBonus);
      },
      
      // Smart page type suggestion
      suggestNextPageType: () => {
        const state = get();
        const { currentPage, recentPages, visitedTypes } = state;
        
        if (!currentPage) {
          // First page - random start
          const startTypes = ['blog', 'product', 'portfolio', 'service'];
          return startTypes[Math.floor(Math.random() * startTypes.length)];
        }
        
        // Contextual suggestions based on current page
        const contextualMappings = {
          blog: ['blog', 'portfolio', 'about', 'contact'],
          product: ['product', 'service', 'about', 'blog'],
          portfolio: ['portfolio', 'service', 'contact', 'blog'],
          service: ['service', 'about', 'contact', 'portfolio'],
          about: ['service', 'portfolio', 'contact', 'blog'],
          contact: ['about', 'service', 'blog', 'portfolio'],
          news: ['blog', 'about', 'product', 'service']
        };
        
        const possibleTypes = contextualMappings[currentPage.pageType] || Object.keys(contextualMappings);
        
        // Filter out recently used types if diversity is needed
        const diversityThreshold = 60;
        const recentSet = new Set(recentPages.slice(-3));
        
        let availableTypes = possibleTypes;
        if (state.calculateDiversityNeed() < diversityThreshold) {
          availableTypes = possibleTypes.filter(type => !recentSet.has(type));
          if (availableTypes.length === 0) {
            availableTypes = possibleTypes; // Fallback if all filtered out
          }
        }
        
        // Prefer unexplored types
        const unexplored = availableTypes.filter(type => !visitedTypes.has(type));
        const finalTypes = unexplored.length > 0 ? unexplored : availableTypes;
        
        return finalTypes[Math.floor(Math.random() * finalTypes.length)];
      },
      
      // Analytics and insights
      getJourneyStats: () => {
        const state = get();
        const { pageHistory, visitedTypes, currentDepth, journeyId } = state;
        
        return {
          journeyId,
          totalPages: currentDepth,
          uniqueTypes: visitedTypes.size,
          journeyLength: pageHistory.length,
          diversityScore: state.calculateDiversityNeed(),
          averageTimePerPage: state.calculateAverageTime(),
          explorationPath: state.explorationPath
        };
      },
      
      calculateAverageTime: () => {
        const state = get();
        const { pageHistory } = state;
        
        if (pageHistory.length < 2) return 0;
        
        const times = pageHistory
          .filter(page => page.generated?.timestamp)
          .map(page => page.generated.timestamp);
          
        if (times.length < 2) return 0;
        
        const intervals = [];
        for (let i = 1; i < times.length; i++) {
          intervals.push(times[i] - times[i-1]);
        }
        
        return intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length;
      },
      
      // Reset and cleanup
      reset: () => {
        set({
          currentPage: null,
          isLoading: false,
          error: null,
          pageHistory: [],
          currentDepth: 0,
          journeyId: null,
          lastPageType: null,
          explorationPath: [],
          visitedTypes: new Set(),
          recentPages: [],
          diversityScore: 100
        });
      }
    }),
    {
      name: 'infinity-loop-state',
      partialize: (state) => ({
        pageHistory: state.pageHistory.slice(-20), // Keep only recent history
        visitedTypes: Array.from(state.visitedTypes), // Convert Set to Array for persistence
        journeyId: state.journeyId,
        currentDepth: state.currentDepth
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.log('Failed to rehydrate state:', error);
        } else if (state) {
          // Convert Array back to Set
          state.visitedTypes = new Set(state.visitedTypes || []);
        }
      }
    }
  )
);

export default useInfinityStore;