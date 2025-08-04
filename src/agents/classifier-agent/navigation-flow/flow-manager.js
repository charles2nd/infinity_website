/**
 * Flow Manager
 * Manages natural navigation flows between different business types
 */

import { NAVIGATION_FLOWS } from '../../../data/business-contexts/navigation-mappings.js';

export class FlowManager {
  constructor() {
    this.flows = NAVIGATION_FLOWS;
    this.flowHistory = [];
    this.contextualWeights = {
      logical: 0.4,      // Logical business connections
      user: 0.3,         // User behavior patterns
      temporal: 0.15,    // Time-based relevance
      serendipity: 0.15  // Surprise/discovery factor
    };
  }

  /**
   * Get navigation flow recommendations
   * @param {Object} options - Flow parameters
   * @returns {Object} Flow recommendations with reasoning
   */
  getRecommendations({ lastType, journeyData, constraints }) {
    try {
      const recommendations = {
        primaryFlow: this._getPrimaryFlow(lastType, journeyData),
        secondaryFlows: this._getSecondaryFlows(lastType, journeyData),
        surpriseOptions: this._getSurpriseOptions(lastType, constraints),
        flowReasoning: this._generateFlowReasoning(lastType, journeyData),
        confidence: this._calculateFlowConfidence(lastType, journeyData)
      };

      // Record flow for pattern learning
      this._recordFlowRecommendation(recommendations, lastType);

      return recommendations;
    } catch (error) {
      console.error('Flow recommendation error:', error);
      return this._getDefaultFlowRecommendations();
    }
  }

  /**
   * Get top flow recommendations for a given type
   * @param {string} fromType - Starting business type
   * @returns {Array} Top recommended types to visit next
   */
  getTopRecommendations(fromType) {
    if (!fromType || !this.flows[fromType]) {
      return this._getUniversalRecommendations();
    }

    const flowData = this.flows[fromType];
    const recommendations = [];

    // Add logical connections
    if (flowData.logical) {
      recommendations.push(...flowData.logical.map(type => ({
        type,
        reason: 'logical',
        weight: this.contextualWeights.logical
      })));
    }

    // Add complementary services
    if (flowData.complementary) {
      recommendations.push(...flowData.complementary.map(type => ({
        type,
        reason: 'complementary',
        weight: this.contextualWeights.logical * 0.8
      })));
    }

    // Sort by weight and return top recommendations
    return recommendations
      .sort((a, b) => b.weight - a.weight)
      .map(rec => rec.type)
      .slice(0, 5);
  }

  /**
   * Analyze flow patterns from user journey
   * @param {Array} visitedTypes - User's journey history
   * @returns {Object} Flow pattern analysis
   */
  analyzeFlowPatterns(visitedTypes) {
    if (visitedTypes.length < 2) {
      return { patterns: [], confidence: 0, recommendations: [] };
    }

    const transitions = this._getTransitions(visitedTypes);
    const patterns = {
      followsLogical: this._analyzesLogicalFlow(transitions),
      explorationStyle: this._analyzeExplorationStyle(transitions),
      preferredCategories: this._analyzePreferredCategories(transitions),
      flowConsistency: this._analyzeFlowConsistency(transitions)
    };

    return {
      patterns,
      confidence: this._calculatePatternConfidence(patterns),
      recommendations: this._generatePatternRecommendations(patterns, visitedTypes)
    };
  }

  /**
   * Check if a transition makes logical sense
   * @param {string} fromType - Source business type
   * @param {string} toType - Target business type
   * @returns {Object} Transition analysis
   */
  validateTransition(fromType, toType) {
    if (!fromType || !toType) {
      return { valid: true, strength: 0.5, reason: 'neutral' };
    }

    const flowData = this.flows[fromType];
    if (!flowData) {
      return { valid: true, strength: 0.4, reason: 'unknown_source' };
    }

    // Check logical connections
    if (flowData.logical?.includes(toType)) {
      return { valid: true, strength: 0.9, reason: 'logical_connection' };
    }

    // Check complementary services
    if (flowData.complementary?.includes(toType)) {
      return { valid: true, strength: 0.8, reason: 'complementary_service' };
    }

    // Check similar complexity
    if (flowData.similarComplexity?.includes(toType)) {
      return { valid: true, strength: 0.7, reason: 'similar_complexity' };
    }

    // Check contrast (intentional variety)
    if (flowData.contrast?.includes(toType)) {
      return { valid: true, strength: 0.6, reason: 'intentional_contrast' };
    }

    // Random/surprise transition
    return { valid: true, strength: 0.3, reason: 'serendipitous' };
  }

  /**
   * Get natural progression paths
   * @param {string} currentType - Current business type
   * @param {Object} userContext - User context and preferences
   * @returns {Array} Suggested progression paths
   */
  getProgressionPaths(currentType, userContext = {}) {
    const paths = [];

    if (!this.flows[currentType]) {
      return this._getGenericProgressionPaths();
    }

    const flowData = this.flows[currentType];

    // Journey-based paths
    if (flowData.journeyPaths) {
      Object.entries(flowData.journeyPaths).forEach(([journeyType, path]) => {
        paths.push({
          type: journeyType,
          path: path,
          description: this._getJourneyDescription(journeyType),
          confidence: this._calculatePathConfidence(path, userContext)
        });
      });
    }

    // Context-based paths
    const contextPaths = this._generateContextualPaths(currentType, userContext);
    paths.push(...contextPaths);

    return paths.sort((a, b) => b.confidence - a.confidence).slice(0, 3);
  }

  /**
   * Get primary flow recommendation
   * @private
   */
  _getPrimaryFlow(lastType, journeyData) {
    if (!lastType || !this.flows[lastType]) {
      return this._getUniversalFlow();
    }

    const flowData = this.flows[lastType];
    let primaryFlow = [];

    // Base on user engagement patterns
    if (journeyData?.engagementTrend === 'increasing') {
      primaryFlow = flowData.logical || flowData.complementary || [];
    } else if (journeyData?.engagementTrend === 'decreasing') {
      primaryFlow = flowData.contrast || flowData.surprise || [];
    } else {
      primaryFlow = flowData.logical || [];
    }

    return primaryFlow.slice(0, 3); // Top 3 recommendations
  }

  /**
   * Get secondary flow options
   * @private
   */
  _getSecondaryFlows(lastType, journeyData) {
    if (!lastType || !this.flows[lastType]) {
      return [];
    }

    const flowData = this.flows[lastType];
    const secondaryFlows = [];

    // Add complementary services
    if (flowData.complementary) {
      secondaryFlows.push({
        type: 'complementary',
        options: flowData.complementary.slice(0, 2),
        reason: 'Services that complement your previous exploration'
      });
    }

    // Add similar complexity
    if (flowData.similarComplexity) {
      secondaryFlows.push({
        type: 'similar_complexity',
        options: flowData.similarComplexity.slice(0, 2),
        reason: 'Similar complexity level to maintain flow'
      });
    }

    return secondaryFlows;
  }

  /**
   * Get surprise options for variety
   * @private
   */
  _getSurpriseOptions(lastType, constraints) {
    const surpriseOptions = [];
    
    // Get contrast options if available
    if (lastType && this.flows[lastType]?.contrast) {
      surpriseOptions.push(...this.flows[lastType].contrast.slice(0, 2));
    }

    // Add variety-boosted options from constraints
    if (constraints.diversityBoosts) {
      const boostedTypes = Array.from(constraints.diversityBoosts.keys()).slice(0, 2);
      surpriseOptions.push(...boostedTypes);
    }

    return [...new Set(surpriseOptions)]; // Remove duplicates
  }

  /**
   * Generate flow reasoning
   * @private
   */
  _generateFlowReasoning(lastType, journeyData) {
    if (!lastType) {
      return 'Starting your exploration journey with popular business types';
    }

    const engagementTrend = journeyData?.engagementTrend || 'stable';
    const navigationPattern = journeyData?.navigationPattern?.type || 'exploring';

    const reasoningMap = {
      increasing: {
        exploring: `You're engaged with ${lastType}! Let's explore related businesses.`,
        linear: `Following your linear exploration from ${lastType} to related types.`,
        focused: `You're focused on ${lastType} - showing similar and complementary businesses.`
      },
      decreasing: {
        exploring: `Mixing things up from ${lastType} to re-engage your interest.`,
        linear: `Breaking the pattern with something different from ${lastType}.`,
        focused: `Adding variety to your ${lastType} focus with contrasting options.`
      },
      stable: {
        exploring: `Natural progression from ${lastType} based on logical connections.`,
        linear: `Continuing your systematic exploration from ${lastType}.`,
        focused: `Building on your ${lastType} interest with related options.`
      }
    };

    return reasoningMap[engagementTrend]?.[navigationPattern] || 
           `Transitioning naturally from ${lastType} to explore new possibilities.`;
  }

  /**
   * Calculate flow confidence
   * @private
   */
  _calculateFlowConfidence(lastType, journeyData) {
    let confidence = 0.5; // baseline
    
    if (lastType && this.flows[lastType]) {
      confidence += 0.3; // Have flow data
    }
    
    if (journeyData?.navigationPattern?.confidence > 0.7) {
      confidence += 0.2; // Strong pattern recognition
    }
    
    return Math.min(confidence, 1);
  }

  /**
   * Record flow recommendation for learning
   * @private
   */
  _recordFlowRecommendation(recommendations, fromType) {
    this.flowHistory.push({
      timestamp: Date.now(),
      fromType,
      recommendations: recommendations.primaryFlow,
      confidence: recommendations.confidence
    });

    // Keep history manageable
    if (this.flowHistory.length > 100) {
      this.flowHistory = this.flowHistory.slice(-100);
    }
  }

  /**
   * Get transitions from visited types
   * @private
   */
  _getTransitions(visitedTypes) {
    const transitions = [];
    for (let i = 1; i < visitedTypes.length; i++) {
      transitions.push({
        from: visitedTypes[i - 1].type,
        to: visitedTypes[i].type,
        timestamp: visitedTypes[i].timestamp
      });
    }
    return transitions;
  }

  /**
   * Analyze if transitions follow logical flow
   * @private
   */
  _analyzesLogicalFlow(transitions) {
    let logicalCount = 0;
    
    transitions.forEach(transition => {
      const validation = this.validateTransition(transition.from, transition.to);
      if (validation.strength > 0.7) {
        logicalCount++;
      }
    });
    
    return transitions.length > 0 ? logicalCount / transitions.length : 0;
  }

  /**
   * Analyze exploration style
   * @private
   */
  _analyzeExplorationStyle(transitions) {
    if (transitions.length < 2) return 'insufficient_data';
    
    const strengths = transitions.map(t => 
      this.validateTransition(t.from, t.to).strength
    );
    
    const avgStrength = strengths.reduce((a, b) => a + b, 0) / strengths.length;
    
    if (avgStrength > 0.8) return 'logical_explorer';
    if (avgStrength > 0.6) return 'balanced_explorer';
    if (avgStrength > 0.4) return 'diverse_explorer';
    return 'random_explorer';
  }

  /**
   * Analyze preferred categories
   * @private
   */
  _analyzePreferredCategories(transitions) {
    const categories = transitions.map(t => t.from);
    const frequencies = new Map();
    
    categories.forEach(cat => {
      frequencies.set(cat, (frequencies.get(cat) || 0) + 1);
    });
    
    const sortedCategories = Array.from(frequencies.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3);
    
    return sortedCategories.map(([cat, freq]) => ({ category: cat, frequency: freq }));
  }

  /**
   * Analyze flow consistency
   * @private
   */
  _analyzeFlowConsistency(transitions) {
    const strengths = transitions.map(t => 
      this.validateTransition(t.from, t.to).strength
    );
    
    if (strengths.length < 2) return 0.5;
    
    const mean = strengths.reduce((a, b) => a + b, 0) / strengths.length;
    const variance = strengths.reduce((sum, strength) => 
      sum + Math.pow(strength - mean, 2), 0) / strengths.length;
    
    return Math.max(0, 1 - variance);
  }

  /**
   * Calculate pattern confidence
   * @private
   */
  _calculatePatternConfidence(patterns) {
    const factors = [
      patterns.followsLogical,
      patterns.flowConsistency,
      patterns.preferredCategories.length > 0 ? 1 : 0
    ];
    
    return factors.reduce((a, b) => a + b, 0) / factors.length;
  }

  /**
   * Generate pattern-based recommendations
   * @private
   */
  _generatePatternRecommendations(patterns, visitedTypes) {
    const recommendations = [];
    
    if (patterns.followsLogical > 0.7) {
      recommendations.push({
        type: 'continue_logical',
        message: 'Continue with logically connected business types',
        weight: 0.8
      });
    }
    
    if (patterns.explorationStyle === 'random_explorer') {
      recommendations.push({
        type: 'add_structure',
        message: 'Add some structure with related business types',
        weight: 0.6
      });
    }
    
    return recommendations;
  }

  /**
   * Default flow recommendations
   * @private
   */
  _getDefaultFlowRecommendations() {
    return {
      primaryFlow: ['restaurant', 'tech-startup', 'creative-agency'],
      secondaryFlows: [],
      surpriseOptions: ['fitness-studio', 'photography'],
      flowReasoning: 'Exploring popular business types',
      confidence: 0.5
    };
  }

  /**
   * Universal flow for unknown types
   * @private
   */
  _getUniversalFlow() {
    return ['restaurant', 'tech-startup', 'retail-store'];
  }

  /**
   * Universal recommendations for unknown types
   * @private
   */
  _getUniversalRecommendations() {
    return ['restaurant', 'tech-startup', 'creative-agency', 'fitness-studio', 'retail-store'];
  }

  /**
   * Generic progression paths
   * @private
   */
  _getGenericProgressionPaths() {
    return [
      {
        type: 'popular',
        path: ['restaurant', 'tech-startup', 'creative-agency'],
        description: 'Popular business types exploration',
        confidence: 0.6
      },
      {
        type: 'diverse',
        path: ['restaurant', 'fitness-studio', 'law-firm'],
        description: 'Diverse business exploration',
        confidence: 0.5
      }
    ];
  }

  /**
   * Get journey description
   * @private
   */
  _getJourneyDescription(journeyType) {
    const descriptions = {
      logical: 'Following logical business connections',
      complementary: 'Exploring complementary services',
      contrast: 'Experiencing contrasting business types',
      complexity: 'Progressing through complexity levels'
    };
    
    return descriptions[journeyType] || 'Exploring business types';
  }

  /**
   * Calculate path confidence
   * @private
   */
  _calculatePathConfidence(path, userContext) {
    // Base confidence on path length and user preferences
    let confidence = 0.5;
    
    if (path.length <= 3) confidence += 0.2; // Shorter paths are more confident
    if (userContext.preferences) confidence += 0.1; // User context available
    
    return Math.min(confidence, 1);
  }

  /**
   * Generate contextual paths
   * @private
   */
  _generateContextualPaths(currentType, userContext) {
    // This would generate paths based on time, location, user preferences
    // Simplified implementation for now
    return [
      {
        type: 'contextual',
        path: [currentType, 'restaurant', 'retail-store'],
        description: 'Context-appropriate exploration',
        confidence: 0.4
      }
    ];
  }
}

export default FlowManager;