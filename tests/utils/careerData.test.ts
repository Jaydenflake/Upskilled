import {
  manufacturingCareers,
  getCareersByCategory,
  getCareerById,
  getCareerCategories,
  getRecommendedCareers
} from '../../src/utils/careerData'
import { CareerCategory } from '../../src/types/career'

describe('Career Data Utils', () => {
  describe('manufacturingCareers', () => {
    test('should have valid career data', () => {
      expect(manufacturingCareers).toBeDefined()
      expect(manufacturingCareers.length).toBeGreaterThan(0)

      // Check that all careers have required fields
      manufacturingCareers.forEach(career => {
        expect(career.id).toBeDefined()
        expect(career.title).toBeDefined()
        expect(career.category).toBeDefined()
        expect(career.description).toBeDefined()
        expect(career.salaryRange).toBeDefined()
        expect(career.salaryRange.min).toBeGreaterThan(0)
        expect(career.salaryRange.max).toBeGreaterThan(career.salaryRange.min)
        expect(career.requiredSkills).toBeDefined()
        expect(career.competencyRequirements).toBeDefined()
      })
    })

    test('should have unique career IDs', () => {
      const ids = manufacturingCareers.map(career => career.id)
      const uniqueIds = [...new Set(ids)]
      expect(ids.length).toBe(uniqueIds.length)
    })

    test('should have valid salary ranges', () => {
      manufacturingCareers.forEach(career => {
        expect(career.salaryRange.min).toBeGreaterThan(0)
        expect(career.salaryRange.max).toBeGreaterThan(career.salaryRange.min)
        expect(career.salaryRange.median).toBeGreaterThanOrEqual(career.salaryRange.min)
        expect(career.salaryRange.median).toBeLessThanOrEqual(career.salaryRange.max)
      })
    })

    test('should have valid competency requirements', () => {
      manufacturingCareers.forEach(career => {
        const reqs = career.competencyRequirements
        expect(reqs.mechanical_aptitude).toBeGreaterThanOrEqual(0)
        expect(reqs.mechanical_aptitude).toBeLessThanOrEqual(5)
        expect(reqs.electrical_knowledge).toBeGreaterThanOrEqual(0)
        expect(reqs.electrical_knowledge).toBeLessThanOrEqual(5)
        expect(reqs.computer_literacy).toBeGreaterThanOrEqual(0)
        expect(reqs.computer_literacy).toBeLessThanOrEqual(5)
        expect(reqs.problem_solving).toBeGreaterThanOrEqual(0)
        expect(reqs.problem_solving).toBeLessThanOrEqual(5)
      })
    })
  })

  describe('getCareersByCategory', () => {
    test('should return careers for valid category', () => {
      const automationCareers = getCareersByCategory('automation_control')
      expect(automationCareers).toBeDefined()
      expect(Array.isArray(automationCareers)).toBe(true)

      automationCareers.forEach(career => {
        expect(career.category).toBe('automation_control')
      })
    })

    test('should return empty array for non-existent category', () => {
      const invalidCareers = getCareersByCategory('invalid_category' as CareerCategory)
      expect(invalidCareers).toEqual([])
    })

    test('should return different results for different categories', () => {
      const automation = getCareersByCategory('automation_control')
      const quality = getCareersByCategory('quality_assurance')

      expect(automation).not.toEqual(quality)
    })
  })

  describe('getCareerById', () => {
    test('should return career for valid ID', () => {
      const career = getCareerById('automation-technician')
      expect(career).toBeDefined()
      expect(career?.id).toBe('automation-technician')
      expect(career?.title).toBe('Automation Technician')
    })

    test('should return undefined for invalid ID', () => {
      const career = getCareerById('non-existent-id')
      expect(career).toBeUndefined()
    })

    test('should return correct career data', () => {
      const career = getCareerById('quality-control-specialist')
      expect(career).toBeDefined()
      if (career) {
        expect(career.category).toBe('quality_assurance')
        expect(career.title).toBe('Quality Control Specialist')
        expect(career.salaryRange).toBeDefined()
        expect(career.requiredSkills.length).toBeGreaterThan(0)
      }
    })
  })

  describe('getCareerCategories', () => {
    test('should return valid category data', () => {
      const categories = getCareerCategories()
      expect(categories).toBeDefined()
      expect(Array.isArray(categories)).toBe(true)
      expect(categories.length).toBeGreaterThan(0)

      categories.forEach(category => {
        expect(category.category).toBeDefined()
        expect(category.label).toBeDefined()
        expect(category.description).toBeDefined()
      })
    })

    test('should have unique categories', () => {
      const categories = getCareerCategories()
      const categoryNames = categories.map(c => c.category)
      const uniqueNames = [...new Set(categoryNames)]
      expect(categoryNames.length).toBe(uniqueNames.length)
    })

    test('should include all expected categories', () => {
      const categories = getCareerCategories()
      const categoryNames = categories.map(c => c.category)

      const expectedCategories: CareerCategory[] = [
        'automation_control',
        'quality_assurance',
        'maintenance_repair',
        'process_improvement',
        'production_operations',
        'safety_compliance'
      ]

      expectedCategories.forEach(expected => {
        expect(categoryNames).toContain(expected)
      })
    })
  })

  describe('getRecommendedCareers', () => {
    test('should return default recommendations when no skills provided', () => {
      const recommendations = getRecommendedCareers()
      expect(recommendations).toBeDefined()
      expect(Array.isArray(recommendations)).toBe(true)
      expect(recommendations.length).toBe(3)

      recommendations.forEach(career => {
        expect(career.id).toBeDefined()
        expect(career.title).toBeDefined()
      })
    })

    test('should return recommendations based on skills', () => {
      const mockSkillsResults = {
        competencyScores: [
          { area: 'mechanical_aptitude', score: 85 },
          { area: 'electrical_knowledge', score: 60 },
          { area: 'computer_literacy', score: 45 },
          { area: 'problem_solving', score: 70 }
        ]
      }

      const recommendations = getRecommendedCareers(mockSkillsResults)
      expect(recommendations).toBeDefined()
      expect(Array.isArray(recommendations)).toBe(true)
      expect(recommendations.length).toBeLessThanOrEqual(3)
    })

    test('should handle empty skills results', () => {
      const mockSkillsResults = {
        competencyScores: []
      }

      const recommendations = getRecommendedCareers(mockSkillsResults)
      expect(recommendations).toBeDefined()
      expect(Array.isArray(recommendations)).toBe(true)
    })

    test('should return valid career objects', () => {
      const recommendations = getRecommendedCareers()

      recommendations.forEach(career => {
        expect(career.id).toBeDefined()
        expect(career.title).toBeDefined()
        expect(career.category).toBeDefined()
        expect(career.salaryRange).toBeDefined()
        expect(career.competencyRequirements).toBeDefined()
      })
    })
  })

  describe('Career data integrity', () => {
    test('should have careers for all categories', () => {
      const categories = getCareerCategories()

      categories.forEach(category => {
        const careers = getCareersByCategory(category.category)
        expect(careers.length).toBeGreaterThan(0)
      })
    })

    test('should have realistic salary ranges', () => {
      manufacturingCareers.forEach(career => {
        // Manufacturing salaries should be reasonable
        expect(career.salaryRange.min).toBeGreaterThan(30000)
        expect(career.salaryRange.max).toBeLessThan(200000)
        expect(career.salaryRange.median).toBeGreaterThan(35000)
      })
    })

    test('should have valid job satisfaction ratings', () => {
      manufacturingCareers.forEach(career => {
        expect(career.jobSatisfactionRating).toBeGreaterThanOrEqual(1)
        expect(career.jobSatisfactionRating).toBeLessThanOrEqual(5)
        expect(career.workLifeBalance).toBeGreaterThanOrEqual(1)
        expect(career.workLifeBalance).toBeLessThanOrEqual(5)
      })
    })
  })
})