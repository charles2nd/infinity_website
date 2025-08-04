/**
 * Variety Manager
 * Ensures variety and prevents repetitive loops in website generation
 */

export class VarietyManager {
  constructor() {
    this.varietyRules = {
      minTimeBetweenRepeats: 5 * 60 * 1000, // 5 minutes
      maxRepeatsPerSession: 2,
      varietyBoostThreshold: 0.3,
      cooldownPeriods: new Map(),
      diversityTargets: {
        categories: 0.7, // 70% variety in categories
        subtypes: 0.8,   // 80% variety in subtypes
        complexity: 0.6  // 60% variety in complexity levels
      }
    };
    
    this.sessionHistory = [];
    this.globalCooldowns = new Map();
  }

  /**
   * Get variety constraints for type selection
   * @param {Object} options - Constraint parameters
   * @returns {Object} Variety constraints and recommendations
   */
  getConstraints({ visitedTypes, preferences, journeyData }) {
    try {
      const constraints = {
        blockedTypes: this._getBlockedTypes(visitedTypes),
        minTimeSinceType: this._getMinTimeSinceType(visitedTypes),
        maxFrequency: this._getMaxFrequency(visitedTypes),
        varietyScore: this.calculateVarietyScore(visitedTypes),
        diversityBoosts: this._getDiversityBoosts(visitedTypes, preferences),
        cooldownTypes: this._getCooldownTypes(),
        recommendations: this._getVarietyRecommendations(visitedTypes, journeyData)
      };

      return constraints;
    } catch (error) {
      console.error('Variety constraint error:', error);
      return this._getDefaultConstraints();
    }
  }

  /**
   * Calculate overall variety score for session
   * @param {Array} visitedTypes - Types visited in session
   * @returns {number} Variety score (0-1)
   */
  calculateVarietyScore(visitedTypes) {
    if (visitedTypes.length === 0) return 1;

    const scores = {
      category: this._calculateCategoryVariety(visitedTypes),
      subtype: this._calculateSubtypeVariety(visitedTypes),
      complexity: this._calculateComplexityVariety(visitedTypes),
      temporal: this._calculateTemporalSpread(visitedTypes)
    };

    const weights = { category: 0.4, subtype: 0.3, complexity: 0.2, temporal: 0.1 };
    
    return Object.entries(scores).reduce((total, [key, score]) => {
      return total + (score * weights[key]);
    }, 0);
  }

  /**
   * Check if a type should be blocked due to variety rules
   * @param {string} typeCategory - Category to check
   * @param {Array} visitedTypes - Session history
   * @returns {boolean} Whether type should be blocked
   */
  shouldBlockType(typeCategory, visitedTypes) {
    // Check frequency limits
    const frequency = this._getTypeFrequency(typeCategory, visitedTypes);
    if (frequency >= this.varietyRules.maxRepeatsPerSession) {
      return true;
    }

    // Check time-based cooldowns
    const lastVisit = this._getLastVisitTime(typeCategory, visitedTypes);
    if (lastVisit && (Date.now() - lastVisit) < this.varietyRules.minTimeBetweenRepeats) {
      return true;
    }

    // Check global cooldowns
    if (this.globalCooldowns.has(typeCategory)) {
      const cooldownEnd = this.globalCooldowns.get(typeCategory);
      if (Date.now() < cooldownEnd) {
        return true;
      }
    }

    return false;
  }

  /**
   * Apply variety boost to underrepresented types
   * @param {Array} candidateTypes - Types being considered
   * @param {Array} visitedTypes - Session history
   * @returns {Array} Types with variety boost applied
   */
  applyVarietyBoosts(candidateTypes, visitedTypes) {
    const categoryFrequencies = this._getCategoryFrequencies(visitedTypes);
    const totalVisits = visitedTypes.length;

    return candidateTypes.map(type => {
      const frequency = categoryFrequencies.get(type.category) || 0;
      const rarityScore = 1 - (frequency / Math.max(totalVisits, 1));
      
      // Apply variety boost if type is underrepresented
      if (rarityScore > this.varietyRules.varietyBoostThreshold) {
        return {
          ...type,
          varietyBoost: rarityScore * 0.3, // Up to 30% boost
          isVarietyBoosted: true
        };
      }
      
      return { ...type, varietyBoost: 0, isVarietyBoosted: false };
    });
  }

  /**
   * Set temporary cooldown for a type
   * @param {string} typeCategory - Category to cool down
   * @param {number} duration - Cooldown duration in milliseconds
   */
  setCooldown(typeCategory, duration = 10 * 60 * 1000) { // Default 10 minutes
    this.globalCooldowns.set(typeCategory, Date.now() + duration);
    
    // Clean up expired cooldowns
    this._cleanupCooldowns();
  }

  /**
   * Get variety recommendations for UI
   * @param {Array} visitedTypes - Session history
   * @returns {Array} User-friendly variety recommendations
   */
  getVarietyRecommendations(visitedTypes) {
    const recommendations = [];
    const varietyScore = this.calculateVarietyScore(visitedTypes);

    if (varietyScore < 0.4) {
      recommendations.push({
        type: 'variety',
        severity: 'high',
        message: 'Let\'s explore some different types of businesses to add variety!',
        action: 'diversify'
      });
    } else if (varietyScore < 0.7) {
      recommendations.push({
        type: 'variety',
        severity: 'medium',
        message: 'We\'ll mix in some new business categories.',
        action: 'moderate-diversify'
      });
    }

    // Check for repetitive patterns
    const repetitiveTypes = this._getRepetitiveTypes(visitedTypes);
    if (repetitiveTypes.length > 0) {
      recommendations.push({
        type: 'repetition',
        severity: 'medium',
        message: `Taking a break from ${repetitiveTypes.join(', ')} to show you something fresh.`,
        action: 'avoid-repetition'
      });
    }

    return recommendations;
  }

  /**
   * Get blocked types based on variety rules
   * @private
   */
  _getBlockedTypes(visitedTypes) {
    const blocked = [];
    const recentTypes = visitedTypes.slice(-3); // Last 3 visits
    
    // Block immediate repetition
    if (recentTypes.length > 0) {
      const lastType = recentTypes[recentTypes.length - 1];
      blocked.push(lastType.type);
    }

    // Block frequently repeated types
    const frequencies = this._getCategoryFrequencies(visitedTypes);
    frequencies.forEach((count, category) => {
      if (count >= this.varietyRules.maxRepeatsPerSession) {
        blocked.push(category);
      }
    });

    return [...new Set(blocked)];
  }

  /**
   * Get minimum time since type was last seen
   * @private
   */
  _getMinTimeSinceType(visitedTypes) {
    if (visitedTypes.length < 3) return 0;
    
    return this.varietyRules.minTimeBetweenRepeats;
  }

  /**
   * Get maximum frequency for any type
   * @private
   */
  _getMaxFrequency(visitedTypes) {
    return this.varietyRules.maxRepeatsPerSession;
  }

  /**
   * Get diversity boosts for underrepresented categories
   * @private
   */
  _getDiversityBoosts(visitedTypes, preferences) {
    const boosts = new Map();
    const frequencies = this._getCategoryFrequencies(visitedTypes);
    const totalVisits = visitedTypes.length;

    // Identify underrepresented categories
    frequencies.forEach((count, category) => {
      const representation = count / Math.max(totalVisits, 1);
      if (representation < 0.2) { // Less than 20% representation
        boosts.set(category, 0.3 - representation);
      }
    });

    return boosts;
  }

  /**
   * Get types currently in cooldown
   * @private
   */
  _getCooldownTypes() {
    const cooledDownTypes = [];
    const now = Date.now();
    
    this.globalCooldowns.forEach((endTime, category) => {
      if (now < endTime) {
        cooledDownTypes.push({
          category,
          remainingTime: endTime - now
        });
      }
    });
    
    return cooledDownTypes;
  }

  /**
   * Get variety recommendations based on current state
   * @private
   */
  _getVarietyRecommendations(visitedTypes, journeyData) {
    const recommendations = {
      diversify: [],
      explore: [],
      balance: []
    };

    const varietyScore = this.calculateVarietyScore(visitedTypes);
    const underrepresented = this._getUnderrepresentedCategories(visitedTypes);

    if (varietyScore < 0.5) {
      recommendations.diversify = underrepresented.slice(0, 3);
    }

    if (journeyData?.engagementTrend === 'decreasing') {
      recommendations.explore = this._getSurpriseCategories(visitedTypes);
    }

    return recommendations;
  }

  /**
   * Calculate category variety score
   * @private
   */
  _calculateCategoryVariety(visitedTypes) {
    const uniqueCategories = new Set(visitedTypes.map(v => v.type)).size;
    const totalVisits = visitedTypes.length;
    
    if (totalVisits === 0) return 1;
    
    // Normalize against expected variety for this number of visits
    const expectedVariety = Math.min(totalVisits, 10); // Cap at 10 different categories
    return Math.min(uniqueCategories / expectedVariety, 1);
  }

  /**
   * Calculate subtype variety score
   * @private
   */
  _calculateSubtypeVariety(visitedTypes) {
    const uniqueSubtypes = new Set(visitedTypes.map(v => v.subtype)).size;
    const totalVisits = visitedTypes.length;
    
    if (totalVisits === 0) return 1;
    
    return Math.min(uniqueSubtypes / totalVisits, 1);
  }

  /**
   * Calculate complexity variety score
   * @private
   */
  _calculateComplexityVariety(visitedTypes) {
    const complexities = visitedTypes.map(v => v.complexity || 'medium');
    const uniqueComplexities = new Set(complexities).size;
    const maxComplexities = 3; // low, medium, high
    
    return uniqueComplexities / maxComplexities;
  }

  /**
   * Calculate temporal spread score
   * @private
   */
  _calculateTemporalSpread(visitedTypes) {
    if (visitedTypes.length < 2) return 1;
    
    const timestamps = visitedTypes.map(v => v.timestamp).sort();
    const timeSpread = timestamps[timestamps.length - 1] - timestamps[0];
    const sessionLength = 30 * 60 * 1000; // 30 minutes
    
    return Math.min(timeSpread / sessionLength, 1);
  }

  /**
   * Get frequency of specific type
   * @private
   */
  _getTypeFrequency(category, visitedTypes) {
    return visitedTypes.filter(v => v.type === category).length;
  }

  /**
   * Get last visit time for type
   * @private
   */
  _getLastVisitTime(category, visitedTypes) {
    const visits = visitedTypes
      .filter(v => v.type === category)
      .sort((a, b) => b.timestamp - a.timestamp);
    
    return visits.length > 0 ? visits[0].timestamp : null;
  }

  /**
   * Get category frequencies map
   * @private
   */
  _getCategoryFrequencies(visitedTypes) {
    const frequencies = new Map();
    
    visitedTypes.forEach(visit => {
      frequencies.set(visit.type, (frequencies.get(visit.type) || 0) + 1);
    });
    
    return frequencies;
  }

  /**
   * Get repetitive types that appear too frequently
   * @private
   */
  _getRepetitiveTypes(visitedTypes) {
    const frequencies = this._getCategoryFrequencies(visitedTypes);
    const repetitive = [];
    
    frequencies.forEach((count, category) => {
      if (count > this.varietyRules.maxRepeatsPerSession) {
        repetitive.push(category);
      }
    });
    
    return repetitive;
  }

  /**
   * Get underrepresented categories
   * @private
   */
  _getUnderrepresentedCategories(visitedTypes) {
    // This would need to reference available categories
    // Simplified implementation for now
    const allCategories = [
      'restaurant', 'tech-startup', 'creative-agency', 'fitness-studio',
      'law-firm', 'medical-practice', 'retail-store', 'consulting',
      'photography', 'real-estate', 'education', 'non-profit'
    ];
    
    const visited = new Set(visitedTypes.map(v => v.type));
    return allCategories.filter(cat => !visited.has(cat));
  }

  /**
   * Get surprise categories for re-engagement
   * @private
   */
  _getSurpriseCategories(visitedTypes) {
    const underrepresented = this._getUnderrepresentedCategories(visitedTypes);
    
    // Return random selection of underrepresented for surprise
    return underrepresented
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
  }

  /**
   * Clean up expired cooldowns
   * @private
   */
  _cleanupCooldowns() {
    const now = Date.now();
    const expiredCooldowns = [];
    
    this.globalCooldowns.forEach((endTime, category) => {
      if (now >= endTime) {
        expiredCooldowns.push(category);
      }
    });
    
    expiredCooldowns.forEach(category => {
      this.globalCooldowns.delete(category);
    });
  }

  /**
   * Get default constraints when error occurs
   * @private
   */
  _getDefaultConstraints() {
    return {
      blockedTypes: [],
      minTimeSinceType: 0,
      maxFrequency: 3,
      varietyScore: 0.5,
      diversityBoosts: new Map(),
      cooldownTypes: [],
      recommendations: { diversify: [], explore: [], balance: [] }
    };
  }
}

export default VarietyManager;