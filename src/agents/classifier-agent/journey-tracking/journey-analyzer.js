/**
 * Journey Analyzer
 * Tracks and analyzes user journey patterns, engagement, and behavior
 */

export class JourneyAnalyzer {
  constructor() {
    this.interactions = [];
    this.sessionData = new Map();
    this.patterns = {
      engagementTrends: [],
      navigationPatterns: [],
      preferenceEvolution: [],
      dwellTimePatterns: []
    };
  }

  /**
   * Analyze current user journey and return insights
   * @param {Object} options - Analysis parameters
   * @returns {Object} Journey analysis results
   */
  async analyze({ session, context }) {
    try {
      const journeyData = {
        engagementTrend: this._calculateEngagementTrend(session),
        navigationPattern: this._analyzeNavigationPattern(session),
        preferenceStability: this._analyzePreferenceStability(session),
        sessionVelocity: this._calculateSessionVelocity(session),
        explorationDepth: this._calculateExplorationDepth(session),
        patterns: this._extractPatterns(session),
        recommendations: this._generateRecommendations(session, context)
      };

      // Update pattern recognition
      this._updatePatterns(journeyData);

      return journeyData;
    } catch (error) {
      console.error('Journey analysis error:', error);
      return this._getDefaultAnalysis();
    }
  }

  /**
   * Record user interaction for analysis
   * @param {Object} interaction - Interaction data
   */
  recordInteraction(interaction) {
    const enrichedInteraction = {
      ...interaction,
      id: this._generateInteractionId(),
      processingTime: Date.now()
    };

    this.interactions.push(enrichedInteraction);
    this._updateSessionData(enrichedInteraction);
    
    // Maintain reasonable interaction history size
    if (this.interactions.length > 1000) {
      this.interactions = this.interactions.slice(-1000);
    }
  }

  /**
   * Calculate engagement score for current session
   * @param {Object} session - Session data
   * @returns {number} Engagement score (0-1)
   */
  calculateEngagementScore(session) {
    if (!session.visitedTypes.length) return 0;

    const factors = {
      dwellTime: this._calculateAverageDwellTime(session),
      interactionDepth: this._calculateInteractionDepth(session),
      returnBehavior: this._calculateReturnBehavior(session),
      explorationBreadth: this._calculateExplorationBreadth(session)
    };

    const weights = { dwellTime: 0.3, interactionDepth: 0.3, returnBehavior: 0.2, explorationBreadth: 0.2 };
    
    return Object.entries(factors).reduce((score, [factor, value]) => {
      return score + (value * weights[factor]);
    }, 0);
  }

  /**
   * Get journey insights for UI display
   * @returns {Object} User-friendly journey insights
   */
  getJourneyInsights(session) {
    const insights = [];
    
    // Engagement insights
    const engagementScore = this.calculateEngagementScore(session);
    if (engagementScore > 0.7) {
      insights.push({
        type: 'positive',
        message: 'You\'re highly engaged! Exploring diverse business types.',
        confidence: 0.8
      });
    } else if (engagementScore < 0.3) {
      insights.push({
        type: 'suggestion',
        message: 'Try interacting more with the websites to get better recommendations.',
        confidence: 0.7
      });
    }

    // Pattern insights
    const dominantPattern = this._getDominantPattern(session);
    if (dominantPattern) {
      insights.push({
        type: 'pattern',
        message: `You tend to explore ${dominantPattern} - we'll show you related types.`,
        confidence: dominantPattern.confidence
      });
    }

    // Variety insights
    const varietyScore = this._calculateVarietyScore(session);
    if (varietyScore < 0.4) {
      insights.push({
        type: 'variety',
        message: 'We\'ll introduce some new business types to expand your exploration.',
        confidence: 0.6
      });
    }

    return insights;
  }

  /**
   * Calculate engagement trend over time
   * @private
   */
  _calculateEngagementTrend(session) {
    if (session.visitedTypes.length < 2) return 'stable';

    const recentVisits = session.visitedTypes.slice(-5);
    const engagementScores = recentVisits.map(visit => {
      const interactions = this._getInteractionsForVisit(visit);
      return this._calculateVisitEngagement(interactions);
    });

    if (engagementScores.length < 2) return 'stable';

    const trend = this._calculateTrend(engagementScores);
    
    if (trend > 0.1) return 'increasing';
    if (trend < -0.1) return 'decreasing';
    return 'stable';
  }

  /**
   * Analyze navigation patterns
   * @private
   */
  _analyzeNavigationPattern(session) {
    const transitions = this._getTransitions(session.visitedTypes);
    
    if (transitions.length < 2) return 'exploring';

    const patterns = {
      linear: this._detectLinearPattern(transitions),
      cyclical: this._detectCyclicalPattern(transitions),
      scattered: this._detectScatteredPattern(transitions),
      focused: this._detectFocusedPattern(transitions)
    };

    const dominantPattern = Object.entries(patterns)
      .sort(([,a], [,b]) => b.score - a.score)[0];

    return {
      type: dominantPattern[0],
      confidence: dominantPattern[1].score,
      description: dominantPattern[1].description
    };
  }

  /**
   * Analyze preference stability
   * @private
   */
  _analyzePreferenceStability(session) {
    if (Object.keys(session.preferences).length < 3) return 'developing';

    const preferenceHistory = this._getPreferenceHistory(session);
    const stability = this._calculatePreferenceStability(preferenceHistory);

    if (stability > 0.7) return 'stable';
    if (stability > 0.4) return 'evolving';
    return 'volatile';
  }

  /**
   * Calculate session velocity (sites per minute)
   * @private
   */
  _calculateSessionVelocity(session) {
    const sessionDuration = Date.now() - session.startTime;
    const sitesVisited = session.visitedTypes.length;
    
    if (sessionDuration === 0) return 0;
    
    return (sitesVisited / (sessionDuration / 60000)); // sites per minute
  }

  /**
   * Calculate exploration depth
   * @private
   */
  _calculateExplorationDepth(session) {
    const uniqueCategories = new Set(session.visitedTypes.map(v => v.type)).size;
    const totalVisits = session.visitedTypes.length;
    
    if (totalVisits === 0) return 0;
    
    return uniqueCategories / Math.min(totalVisits, 10); // normalize to max 10 visits
  }

  /**
   * Extract behavioral patterns
   * @private
   */
  _extractPatterns(session) {
    return {
      favoriteCategories: this._getFavoriteCategories(session),
      timePreferences: this._getTimePreferences(session),
      engagementTriggers: this._getEngagementTriggers(session),
      avoidancePatterns: this._getAvoidancePatterns(session)
    };
  }

  /**
   * Generate personalized recommendations
   * @private
   */
  _generateRecommendations(session, context) {
    const recommendations = [];

    // Based on engagement patterns
    const highEngagementTypes = this._getHighEngagementTypes(session);
    if (highEngagementTypes.length > 0) {
      recommendations.push({
        type: 'similar',
        categories: highEngagementTypes,
        reason: 'Based on your high engagement with similar businesses'
      });
    }

    // Based on time patterns
    const timeRecommendations = this._getTimeBasedRecommendations(context);
    if (timeRecommendations.length > 0) {
      recommendations.push({
        type: 'temporal',
        categories: timeRecommendations,
        reason: 'Relevant for current time of day'
      });
    }

    // Based on exploration gaps
    const unexploredCategories = this._getUnexploredCategories(session);
    if (unexploredCategories.length > 0) {
      recommendations.push({
        type: 'exploration',
        categories: unexploredCategories.slice(0, 3),
        reason: 'New business types you might find interesting'
      });
    }

    return recommendations;
  }

  /**
   * Update pattern recognition models
   * @private
   */
  _updatePatterns(journeyData) {
    this.patterns.engagementTrends.push({
      timestamp: Date.now(),
      trend: journeyData.engagementTrend,
      score: journeyData.engagementScore
    });

    this.patterns.navigationPatterns.push({
      timestamp: Date.now(),
      pattern: journeyData.navigationPattern
    });

    // Keep patterns history manageable
    Object.keys(this.patterns).forEach(key => {
      if (this.patterns[key].length > 100) {
        this.patterns[key] = this.patterns[key].slice(-100);
      }
    });
  }

  /**
   * Update session-specific data
   * @private
   */
  _updateSessionData(interaction) {
    const sessionId = interaction.sessionId;
    
    if (!this.sessionData.has(sessionId)) {
      this.sessionData.set(sessionId, {
        interactions: [],
        startTime: interaction.timestamp,
        lastActivity: interaction.timestamp
      });
    }

    const sessionInfo = this.sessionData.get(sessionId);
    sessionInfo.interactions.push(interaction);
    sessionInfo.lastActivity = interaction.timestamp;
  }

  /**
   * Helper methods for pattern detection
   * @private
   */
  _detectLinearPattern(transitions) {
    // Logic to detect if user moves through business types in a linear fashion
    const categories = transitions.map(t => t.from);
    const uniqueCategories = [...new Set(categories)];
    
    return {
      score: uniqueCategories.length / categories.length,
      description: 'Exploring business types in sequence'
    };
  }

  _detectCyclicalPattern(transitions) {
    // Logic to detect if user returns to previous business types
    const categories = transitions.map(t => t.from);
    const cycles = this._findCycles(categories);
    
    return {
      score: cycles.length / Math.max(categories.length, 1),
      description: 'Returning to previously visited business types'
    };
  }

  _detectScatteredPattern(transitions) {
    // Logic to detect random/scattered exploration
    const categories = transitions.map(t => t.from);
    const randomnessScore = this._calculateRandomness(categories);
    
    return {
      score: randomnessScore,
      description: 'Exploring diverse business types randomly'
    };
  }

  _detectFocusedPattern(transitions) {
    // Logic to detect focused exploration within specific categories
    const categories = transitions.map(t => t.from);
    const focusScore = this._calculateFocus(categories);
    
    return {
      score: focusScore,
      description: 'Focusing on specific types of businesses'
    };
  }

  /**
   * Utility methods
   * @private
   */
  _generateInteractionId() {
    return `int_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  _getDefaultAnalysis() {
    return {
      engagementTrend: 'stable',
      navigationPattern: { type: 'exploring', confidence: 0.5 },
      preferenceStability: 'developing',
      sessionVelocity: 0,
      explorationDepth: 0,
      patterns: {},
      recommendations: []
    };
  }

  _calculateTrend(values) {
    if (values.length < 2) return 0;
    
    const n = values.length;
    const sumX = n * (n + 1) / 2;
    const sumY = values.reduce((a, b) => a + b, 0);
    const sumXY = values.reduce((sum, y, i) => sum + y * (i + 1), 0);
    const sumX2 = n * (n + 1) * (2 * n + 1) / 6;
    
    return (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  }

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

  _findCycles(categories) {
    const cycles = [];
    const seen = new Map();
    
    categories.forEach((category, index) => {
      if (seen.has(category)) {
        const cycleLength = index - seen.get(category);
        cycles.push({ category, length: cycleLength });
      }
      seen.set(category, index);
    });
    
    return cycles;
  }

  _calculateRandomness(categories) {
    if (categories.length < 2) return 0;
    
    let changes = 0;
    for (let i = 1; i < categories.length; i++) {
      if (categories[i] !== categories[i - 1]) {
        changes++;
      }
    }
    
    return changes / (categories.length - 1);
  }

  _calculateFocus(categories) {
    const uniqueCount = new Set(categories).size;
    return 1 - (uniqueCount / categories.length);
  }
}

export default JourneyAnalyzer;