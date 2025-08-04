/**
 * Website Type Classifier Agent
 * Intelligently determines what type of website to generate next
 */

import { TypeSelector } from './business-types/type-selector.js';
import { JourneyAnalyzer } from './journey-tracking/journey-analyzer.js';
import { VarietyManager } from './variety-engine/variety-manager.js';
import { FlowManager } from './navigation-flow/flow-manager.js';

export class ClassifierAgent {
  constructor() {
    this.typeSelector = new TypeSelector();
    this.journeyAnalyzer = new JourneyAnalyzer();
    this.varietyManager = new VarietyManager();
    this.flowManager = new FlowManager();
    
    this.currentSession = {
      visitedTypes: [],
      preferences: {},
      engagementPatterns: {},
      startTime: Date.now(),
      lastTransition: null
    };
  }

  /**
   * Main classification method - determines next website type
   * @param {Object} context - Current context and user data
   * @returns {Object} Selected business type with generation parameters
   */
  async classifyNext(context = {}) {
    try {
      // Analyze current user journey
      const journeyData = await this.journeyAnalyzer.analyze({
        session: this.currentSession,
        context
      });

      // Check variety constraints
      const varietyConstraints = this.varietyManager.getConstraints({
        visitedTypes: this.currentSession.visitedTypes,
        preferences: this.currentSession.preferences,
        journeyData
      });

      // Determine natural navigation flow
      const flowRecommendations = this.flowManager.getRecommendations({
        lastType: this.currentSession.lastTransition?.type,
        journeyData,
        constraints: varietyConstraints
      });

      // Select appropriate business type
      const selectedType = await this.typeSelector.select({
        constraints: varietyConstraints,
        recommendations: flowRecommendations,
        context,
        preferences: this.currentSession.preferences
      });

      // Update session tracking
      this._updateSession(selectedType, journeyData);

      return {
        businessType: selectedType,
        metadata: {
          reasoning: selectedType.selectionReason,
          confidence: selectedType.confidence,
          varietyScore: varietyConstraints.varietyScore,
          flowContext: flowRecommendations.primaryFlow,
          sessionContext: {
            visitCount: this.currentSession.visitedTypes.length,
            sessionDuration: Date.now() - this.currentSession.startTime,
            engagementTrend: journeyData.engagementTrend
          }
        }
      };
    } catch (error) {
      console.error('Classification error:', error);
      return this._getFallbackClassification();
    }
  }

  /**
   * Record user interaction with generated website
   * @param {Object} interaction - User interaction data
   */
  recordInteraction(interaction) {
    this.journeyAnalyzer.recordInteraction({
      ...interaction,
      timestamp: Date.now(),
      sessionId: this.currentSession.startTime
    });

    // Update real-time preferences
    this._updatePreferences(interaction);
  }

  /**
   * Get current session analytics
   * @returns {Object} Session analytics data
   */
  getSessionAnalytics() {
    return {
      visitedTypes: this.currentSession.visitedTypes,
      preferences: this.currentSession.preferences,
      varietyScore: this.varietyManager.calculateVarietyScore(this.currentSession.visitedTypes),
      engagementScore: this.journeyAnalyzer.calculateEngagementScore(this.currentSession),
      recommendedNextTypes: this.flowManager.getTopRecommendations(this.currentSession.lastTransition?.type)
    };
  }

  /**
   * Reset session (for new user or explicit reset)
   */
  resetSession() {
    this.currentSession = {
      visitedTypes: [],
      preferences: {},
      engagementPatterns: {},
      startTime: Date.now(),
      lastTransition: null
    };
  }

  /**
   * Update session with new classification
   * @private
   */
  _updateSession(selectedType, journeyData) {
    this.currentSession.visitedTypes.push({
      type: selectedType.category,
      subtype: selectedType.subtype,
      timestamp: Date.now(),
      confidence: selectedType.confidence
    });

    this.currentSession.lastTransition = {
      type: selectedType.category,
      subtype: selectedType.subtype,
      timestamp: Date.now()
    };

    // Update engagement patterns
    this.currentSession.engagementPatterns = {
      ...this.currentSession.engagementPatterns,
      ...journeyData.patterns
    };
  }

  /**
   * Update user preferences based on interactions
   * @private
   */
  _updatePreferences(interaction) {
    const { businessType, dwellTime, interactions, rating } = interaction;
    
    if (!this.currentSession.preferences[businessType]) {
      this.currentSession.preferences[businessType] = {
        score: 0,
        interactions: 0,
        totalDwellTime: 0
      };
    }

    const pref = this.currentSession.preferences[businessType];
    pref.interactions++;
    pref.totalDwellTime += dwellTime || 0;
    
    // Weight recent interactions more heavily
    const engagementScore = this._calculateEngagementScore(interaction);
    pref.score = (pref.score * 0.8) + (engagementScore * 0.2);
  }

  /**
   * Calculate engagement score for interaction
   * @private
   */
  _calculateEngagementScore(interaction) {
    const { dwellTime = 0, interactions = 0, rating = 0 } = interaction;
    
    const timeScore = Math.min(dwellTime / 30000, 1); // 30 seconds max
    const interactionScore = Math.min(interactions / 10, 1); // 10 interactions max
    const ratingScore = rating / 5; // 5-star rating
    
    return (timeScore * 0.4) + (interactionScore * 0.4) + (ratingScore * 0.2);
  }

  /**
   * Fallback classification when main logic fails
   * @private
   */
  _getFallbackClassification() {
    const fallbackTypes = [
      'restaurant',
      'tech-startup',
      'creative-agency',
      'fitness-studio',
      'local-business'
    ];
    
    const randomType = fallbackTypes[Math.floor(Math.random() * fallbackTypes.length)];
    
    return {
      businessType: {
        category: randomType,
        subtype: 'general',
        confidence: 0.5,
        selectionReason: 'Fallback selection due to classification error'
      },
      metadata: {
        reasoning: 'System fallback',
        confidence: 0.5,
        varietyScore: 0.5,
        flowContext: 'random',
        sessionContext: {
          visitCount: this.currentSession.visitedTypes.length,
          sessionDuration: Date.now() - this.currentSession.startTime,
          engagementTrend: 'unknown'
        }
      }
    };
  }
}

export default ClassifierAgent;