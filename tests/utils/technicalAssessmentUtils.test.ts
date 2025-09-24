import {
  generateTechnicalInsights,
  generateAdvancedPlacements,
  formatCategoryName,
  calculateTimeToComplete,
  getPriorityLearningOrder
} from '../../src/utils/technicalAssessmentUtils'
import { TechnicalAssessmentResults } from '../../src/types/technical'

describe('Technical Assessment Utils', () => {
  const mockResults: TechnicalAssessmentResults = {
    userId: 'test-user',
    overallScore: 75,
    categoryScores: {
      manufacturing_basics: 85,
      safety_protocols: 90,
      technical_mathematics: 60,
      blueprint_reading: 70,
      quality_control: 45
    },
    knowledgeGaps: ['quality_control', 'technical_mathematics'],
    advancedPlacements: ['safety_protocols', 'manufacturing_basics'],
    recommendations: ['Good performance with areas for improvement'],
    totalTimeMinutes: 18,
    completedAt: new Date()
  }

  describe('generateTechnicalInsights', () => {
    it('should identify strong areas correctly', () => {
      const insights = generateTechnicalInsights(mockResults)

      expect(insights.strongAreas).toContain('Manufacturing Basics')
      expect(insights.strongAreas).toContain('Safety Protocols')
      expect(insights.strongAreas).not.toContain('Quality Control')
    })

    it('should identify improvement areas correctly', () => {
      const insights = generateTechnicalInsights(mockResults)

      expect(insights.improvementAreas).toContain('Quality Control')
      expect(insights.improvementAreas).toContain('Technical Mathematics')
      expect(insights.improvementAreas).not.toContain('Safety Protocols')
    })

    it('should suggest appropriate modules for knowledge gaps', () => {
      const insights = generateTechnicalInsights(mockResults)

      expect(insights.suggestedModules).toContain('Quality Management Systems')
      expect(insights.suggestedModules).toContain('Manufacturing Mathematics')
    })

    it('should generate skip recommendations for advanced areas', () => {
      const insights = generateTechnicalInsights(mockResults)

      expect(insights.skipRecommendations).toContain('Basic Safety Orientation')
      expect(insights.skipRecommendations).toContain('Basic Manufacturing Overview')
    })

    it('should estimate learning time based on score and gaps', () => {
      const insights = generateTechnicalInsights(mockResults)

      expect(insights.estimatedLearningTime).toBeGreaterThan(0)
      expect(insights.estimatedLearningTime).toBeLessThan(200)
    })
  })

  describe('generateAdvancedPlacements', () => {
    it('should create recommendations for advanced areas', () => {
      const placements = generateAdvancedPlacements(mockResults)

      expect(placements).toHaveLength(2)

      const safetyPlacement = placements.find(p => p.module.includes('Safety'))
      expect(safetyPlacement).toBeDefined()
      expect(safetyPlacement?.reason).toContain('safety knowledge')

      const manufacturingPlacement = placements.find(p => p.module.includes('Manufacturing'))
      expect(manufacturingPlacement).toBeDefined()
      expect(manufacturingPlacement?.prerequisites).toContain('Complete safety certification')
    })

    it('should not create recommendations for low-scoring areas', () => {
      const lowScoreResults = {
        ...mockResults,
        categoryScores: {
          manufacturing_basics: 50,
          safety_protocols: 60,
          technical_mathematics: 30,
          blueprint_reading: 40,
          quality_control: 25
        },
        advancedPlacements: []
      }

      const placements = generateAdvancedPlacements(lowScoreResults)
      expect(placements).toHaveLength(0)
    })
  })

  describe('formatCategoryName', () => {
    it('should format category names correctly', () => {
      expect(formatCategoryName('manufacturing_basics')).toBe('Manufacturing Basics')
      expect(formatCategoryName('safety_protocols')).toBe('Safety Protocols')
      expect(formatCategoryName('technical_mathematics')).toBe('Technical Mathematics')
      expect(formatCategoryName('blueprint_reading')).toBe('Blueprint Reading')
      expect(formatCategoryName('quality_control')).toBe('Quality Control')
    })
  })

  describe('calculateTimeToComplete', () => {
    it('should calculate weeks and months correctly', () => {
      const timeEstimate = calculateTimeToComplete(mockResults, 10)

      expect(timeEstimate.weeks).toBeGreaterThan(0)
      expect(timeEstimate.months).toBeGreaterThan(0)
      expect(timeEstimate.months).toBeLessThanOrEqual(timeEstimate.weeks)
    })

    it('should adjust time based on study hours per week', () => {
      const time10Hours = calculateTimeToComplete(mockResults, 10)
      const time20Hours = calculateTimeToComplete(mockResults, 20)

      expect(time20Hours.weeks).toBeLessThan(time10Hours.weeks)
      expect(time20Hours.months).toBeLessThanOrEqual(time10Hours.months)
    })
  })

  describe('getPriorityLearningOrder', () => {
    it('should order categories by score (lowest first)', () => {
      const order = getPriorityLearningOrder(mockResults)

      expect(order[0]).toBe('Quality Control') // Lowest score (45)
      expect(order[1]).toBe('Technical Mathematics') // Second lowest (60)
      expect(order[order.length - 1]).toBe('Safety Protocols') // Highest score (90)
    })

    it('should handle missing scores gracefully', () => {
      const incompleteResults = {
        ...mockResults,
        categoryScores: {
          manufacturing_basics: 75,
          safety_protocols: 85
        }
      }

      const order = getPriorityLearningOrder(incompleteResults)
      expect(order).toHaveLength(2)
      expect(order).toContain('Manufacturing Basics')
      expect(order).toContain('Safety Protocols')
    })
  })

  describe('Edge Cases', () => {
    it('should handle perfect scores', () => {
      const perfectResults = {
        ...mockResults,
        overallScore: 100,
        categoryScores: {
          manufacturing_basics: 100,
          safety_protocols: 100,
          technical_mathematics: 100,
          blueprint_reading: 100,
          quality_control: 100
        },
        knowledgeGaps: [],
        advancedPlacements: ['manufacturing_basics', 'safety_protocols', 'technical_mathematics', 'blueprint_reading', 'quality_control']
      }

      const insights = generateTechnicalInsights(perfectResults)
      expect(insights.strongAreas).toHaveLength(5)
      expect(insights.improvementAreas).toHaveLength(0)
      expect(insights.estimatedLearningTime).toBeLessThan(50)
    })

    it('should handle very low scores', () => {
      const lowResults = {
        ...mockResults,
        overallScore: 20,
        categoryScores: {
          manufacturing_basics: 20,
          safety_protocols: 15,
          technical_mathematics: 25,
          blueprint_reading: 18,
          quality_control: 22
        },
        knowledgeGaps: ['manufacturing_basics', 'safety_protocols', 'technical_mathematics', 'blueprint_reading', 'quality_control'],
        advancedPlacements: []
      }

      const insights = generateTechnicalInsights(lowResults)
      expect(insights.strongAreas).toHaveLength(0)
      expect(insights.improvementAreas).toHaveLength(5)
      expect(insights.estimatedLearningTime).toBeGreaterThan(80)
    })

    it('should handle empty category scores', () => {
      const emptyResults = {
        ...mockResults,
        categoryScores: {},
        knowledgeGaps: [],
        advancedPlacements: []
      }

      const insights = generateTechnicalInsights(emptyResults)
      expect(insights.strongAreas).toHaveLength(0)
      expect(insights.improvementAreas).toHaveLength(0)
      expect(insights.estimatedLearningTime).toBeGreaterThan(0)
    })
  })
})