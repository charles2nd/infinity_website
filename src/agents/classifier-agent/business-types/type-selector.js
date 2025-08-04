/**
 * Business Type Selector
 * Handles intelligent selection of business types based on context and constraints
 */

import { BUSINESS_CATEGORIES } from '../../../data/business-contexts/navigation-mappings.js';

export class TypeSelector {
  constructor() {
    this.categories = BUSINESS_CATEGORIES;
    this.selectionHistory = [];
    this.contextWeights = {
      preference: 0.3,
      variety: 0.25,
      flow: 0.25,
      temporal: 0.1,
      geographic: 0.1
    };
  }

  /**
   * Select appropriate business type based on multiple factors
   * @param {Object} options - Selection parameters
   * @returns {Object} Selected business type with metadata
   */
  async select({ constraints, recommendations, context, preferences }) {
    try {
      // Get eligible types based on constraints
      const eligibleTypes = this._getEligibleTypes(constraints);
      
      // Score each eligible type
      const scoredTypes = await this._scoreTypes({
        types: eligibleTypes,
        recommendations,
        context,
        preferences,
        constraints
      });

      // Select best type with some randomization to maintain surprise
      const selectedType = this._selectWithVariation(scoredTypes);

      // Record selection for future reference
      this._recordSelection(selectedType);

      return selectedType;
    } catch (error) {
      console.error('Type selection error:', error);
      return this._getRandomType();
    }
  }

  /**
   * Get types that meet variety and constraint requirements
   * @private
   */
  _getEligibleTypes(constraints) {
    const allTypes = this._getAllBusinessTypes();
    
    return allTypes.filter(type => {
      // Check variety constraints
      if (constraints.blockedTypes?.includes(type.category)) {
        return false;
      }
      
      // Check minimum time since last seen
      if (constraints.minTimeSinceType && 
          this._timeSinceLastSeen(type.category) < constraints.minTimeSinceType) {
        return false;
      }
      
      // Check maximum frequency
      if (constraints.maxFrequency && 
          this._getTypeFrequency(type.category) > constraints.maxFrequency) {
        return false;
      }
      
      return true;
    });
  }

  /**
   * Score types based on multiple factors
   * @private
   */
  async _scoreTypes({ types, recommendations, context, preferences, constraints }) {
    return types.map(type => {
      const scores = {
        preference: this._calculatePreferenceScore(type, preferences),
        variety: this._calculateVarietyScore(type, constraints),
        flow: this._calculateFlowScore(type, recommendations),
        temporal: this._calculateTemporalScore(type, context),
        geographic: this._calculateGeographicScore(type, context)
      };

      // Weighted total score
      const totalScore = Object.entries(scores).reduce((sum, [key, score]) => {
        return sum + (score * this.contextWeights[key]);
      }, 0);

      return {
        ...type,
        scores,
        totalScore,
        confidence: this._calculateConfidence(scores),
        selectionReason: this._generateReason(type, scores)
      };
    }).sort((a, b) => b.totalScore - a.totalScore);
  }

  /**
   * Select type with weighted randomization
   * @private
   */
  _selectWithVariation(scoredTypes) {
    if (scoredTypes.length === 0) {
      return this._getRandomType();
    }

    // Top 3 candidates get weighted selection
    const topCandidates = scoredTypes.slice(0, 3);
    const weights = [0.6, 0.3, 0.1]; // Favor top choice but allow variation
    
    const random = Math.random();
    let cumulativeWeight = 0;
    
    for (let i = 0; i < topCandidates.length; i++) {
      cumulativeWeight += weights[i];
      if (random <= cumulativeWeight) {
        return topCandidates[i];
      }
    }
    
    return topCandidates[0];
  }

  /**
   * Calculate preference score based on user history
   * @private
   */
  _calculatePreferenceScore(type, preferences) {
    const categoryPref = preferences[type.category];
    const subtypePref = preferences[type.subtype];
    
    let score = 0.5; // neutral baseline
    
    if (categoryPref) {
      score += categoryPref.score * 0.7;
    }
    
    if (subtypePref) {
      score += subtypePref.score * 0.3;
    }
    
    return Math.min(score, 1);
  }

  /**
   * Calculate variety score (higher for less recently seen)
   * @private
   */
  _calculateVarietyScore(type, constraints) {
    const timeSince = this._timeSinceLastSeen(type.category);
    const frequency = this._getTypeFrequency(type.category);
    
    // Higher score for longer time since last seen
    const timeScore = Math.min(timeSince / (30 * 60 * 1000), 1); // 30 minutes max
    
    // Higher score for less frequent types
    const frequencyScore = Math.max(0, 1 - (frequency / 5)); // Max 5 visits
    
    return (timeScore * 0.6) + (frequencyScore * 0.4);
  }

  /**
   * Calculate flow score based on navigation recommendations
   * @private
   */
  _calculateFlowScore(type, recommendations) {
    if (!recommendations.primaryFlow) return 0.5;
    
    const isInPrimaryFlow = recommendations.primaryFlow.includes(type.category);
    const isInSecondaryFlow = recommendations.secondaryFlows?.some(flow => 
      flow.includes(type.category)
    );
    
    if (isInPrimaryFlow) return 0.9;
    if (isInSecondaryFlow) return 0.7;
    
    return 0.3; // Surprise element for unrelated types
  }

  /**
   * Calculate temporal relevance score
   * @private
   */
  _calculateTemporalScore(type, context) {
    const now = new Date();
    const hour = now.getHours();
    const dayOfWeek = now.getDay();
    const month = now.getMonth();
    
    let score = 0.5;
    
    // Time of day relevance
    if (type.temporalFactors?.peakHours?.includes(hour)) {
      score += 0.2;
    }
    
    // Day of week relevance
    if (type.temporalFactors?.peakDays?.includes(dayOfWeek)) {
      score += 0.15;
    }
    
    // Seasonal relevance
    if (type.temporalFactors?.peakMonths?.includes(month)) {
      score += 0.15;
    }
    
    return Math.min(score, 1);
  }

  /**
   * Calculate geographic relevance score
   * @private
   */
  _calculateGeographicScore(type, context) {
    if (!context.location) return 0.5;
    
    const { location } = context;
    let score = 0.5;
    
    // Urban vs rural relevance
    if (type.geographicFactors?.urbanRelevance && location.isUrban) {
      score += 0.2;
    }
    
    if (type.geographicFactors?.ruralRelevance && !location.isUrban) {
      score += 0.2;
    }
    
    // Regional preferences
    if (type.geographicFactors?.regions?.includes(location.region)) {
      score += 0.15;
    }
    
    return Math.min(score, 1);
  }

  /**
   * Calculate confidence score based on individual scores
   * @private
   */
  _calculateConfidence(scores) {
    const variance = this._calculateVariance(Object.values(scores));
    const average = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;
    
    // Higher confidence when scores are high and consistent
    return Math.min(average * (1 - variance), 1);
  }

  /**
   * Generate human-readable selection reason
   * @private
   */
  _generateReason(type, scores) {
    const maxScore = Math.max(...Object.values(scores));
    const maxFactor = Object.entries(scores).find(([, score]) => score === maxScore)?.[0];
    
    const reasons = {
      preference: `Selected based on your preference for ${type.category} businesses`,
      variety: `Chosen to add variety - you haven't seen this type recently`,
      flow: `Natural progression from your previous website exploration`,
      temporal: `Relevant for current time and season`,
      geographic: `Matches your geographic context and preferences`
    };
    
    return reasons[maxFactor] || `Selected as a good match for your current session`;
  }

  /**
   * Get all available business types
   * @private
   */
  _getAllBusinessTypes() {
    const types = [];
    
    Object.entries(this.categories).forEach(([category, config]) => {
      config.subtypes.forEach(subtype => {
        types.push({
          category,
          subtype: subtype.name,
          displayName: subtype.displayName,
          description: subtype.description,
          complexity: config.complexity,
          temporalFactors: config.temporalFactors,
          geographicFactors: config.geographicFactors,
          designPatterns: subtype.designPatterns
        });
      });
    });
    
    return types;
  }

  /**
   * Time since type was last seen
   * @private
   */
  _timeSinceLastSeen(category) {
    const lastSeen = this.selectionHistory
      .filter(selection => selection.category === category)
      .sort((a, b) => b.timestamp - a.timestamp)[0];
    
    return lastSeen ? Date.now() - lastSeen.timestamp : Infinity;
  }

  /**
   * Frequency of type selection
   * @private
   */
  _getTypeFrequency(category) {
    return this.selectionHistory.filter(selection => selection.category === category).length;
  }

  /**
   * Record selection for future reference
   * @private
   */
  _recordSelection(selectedType) {
    this.selectionHistory.push({
      category: selectedType.category,
      subtype: selectedType.subtype,
      timestamp: Date.now(),
      totalScore: selectedType.totalScore
    });
    
    // Keep only recent history (last 50 selections)
    if (this.selectionHistory.length > 50) {
      this.selectionHistory = this.selectionHistory.slice(-50);
    }
  }

  /**
   * Calculate variance for confidence scoring
   * @private
   */
  _calculateVariance(values) {
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const squareDiffs = values.map(value => Math.pow(value - mean, 2));
    return squareDiffs.reduce((a, b) => a + b, 0) / values.length;
  }

  /**
   * Fallback random type selection
   * @private
   */
  _getRandomType() {
    const allTypes = this._getAllBusinessTypes();
    const randomType = allTypes[Math.floor(Math.random() * allTypes.length)];
    
    return {
      ...randomType,
      totalScore: 0.5,
      confidence: 0.3,
      selectionReason: 'Random selection due to system fallback'
    };
  }
}

export default TypeSelector;