import {
  calculateAssessmentResults,
  getCompetencyInsights,
  generateLearningRecommendations,
  formatScoreForDisplay
} from '../../src/utils/assessmentScoring'
import { AssessmentQuestion, AssessmentAnswer } from '../../src/types/assessment'

describe('Assessment Scoring', () => {
  const mockQuestions: AssessmentQuestion[] = [
    {
      id: 'q1',
      type: 'multiple_choice',
      competencyArea: 'mechanical_aptitude',
      question: 'Test question 1',
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 'A',
      weight: 1
    },
    {
      id: 'q2',
      type: 'true_false',
      competencyArea: 'electrical_knowledge',
      question: 'Test question 2',
      correctAnswer: true,
      weight: 2
    },
    {
      id: 'q3',
      type: 'scale',
      competencyArea: 'computer_literacy',
      question: 'Test question 3',
      weight: 1
    },
    {
      id: 'q4',
      type: 'multiple_choice',
      competencyArea: 'problem_solving',
      question: 'Test question 4',
      options: ['X', 'Y', 'Z'],
      correctAnswer: 'Y',
      weight: 1
    }
  ]

  const mockAnswers: AssessmentAnswer[] = [
    {
      questionId: 'q1',
      answer: 'A',
      timeSpent: 30,
      confidence: 4,
      timestamp: new Date()
    },
    {
      questionId: 'q2',
      answer: 'true',
      timeSpent: 45,
      confidence: 5,
      timestamp: new Date()
    },
    {
      questionId: 'q3',
      answer: 4,
      timeSpent: 20,
      confidence: 3,
      timestamp: new Date()
    },
    {
      questionId: 'q4',
      answer: 'Z',
      timeSpent: 60,
      confidence: 2,
      timestamp: new Date()
    }
  ]

  describe('calculateAssessmentResults', () => {
    test('should calculate correct overall score', () => {
      const results = calculateAssessmentResults(mockQuestions, mockAnswers)

      expect(results.overallScore).toBeGreaterThan(0)
      expect(results.overallScore).toBeLessThanOrEqual(100)
      expect(results.totalQuestions).toBe(4)
      expect(results.answeredQuestions).toBe(4)
    })

    test('should calculate competency scores for all areas', () => {
      const results = calculateAssessmentResults(mockQuestions, mockAnswers)

      expect(results.competencyScores).toHaveLength(4)
      expect(results.competencyScores.map(cs => cs.area)).toEqual([
        'mechanical_aptitude',
        'electrical_knowledge',
        'computer_literacy',
        'problem_solving'
      ])
    })

    test('should count correct answers properly', () => {
      const results = calculateAssessmentResults(mockQuestions, mockAnswers)

      // q1: correct (A), q2: correct (true), q3: scale (no correct), q4: incorrect (Z instead of Y)
      expect(results.correctAnswers).toBe(2)
    })

    test('should calculate time spent', () => {
      const results = calculateAssessmentResults(mockQuestions, mockAnswers)

      const expectedTime = 30 + 45 + 20 + 60
      expect(results.timeSpent).toBe(expectedTime)
    })

    test('should determine recommended starting level', () => {
      const results = calculateAssessmentResults(mockQuestions, mockAnswers)

      expect(['beginner', 'intermediate', 'advanced']).toContain(results.recommendedStartingLevel)
    })

    test('should handle empty answers gracefully', () => {
      const results = calculateAssessmentResults(mockQuestions, [])

      expect(results.overallScore).toBe(0)
      expect(results.answeredQuestions).toBe(0)
      expect(results.correctAnswers).toBe(0)
      expect(results.timeSpent).toBe(0)
    })

    test('should apply scoring options correctly', () => {
      const options = {
        penalizeIncorrect: true,
        timeBonus: false,
        confidenceWeight: 0.2
      }

      const results = calculateAssessmentResults(mockQuestions, mockAnswers, options)

      expect(results).toBeDefined()
      expect(results.overallScore).toBeGreaterThanOrEqual(0)
    })
  })

  describe('getCompetencyInsights', () => {
    test('should generate insights for high scores', () => {
      const highScore = {
        area: 'mechanical_aptitude' as const,
        score: 90,
        maxPossible: 100,
        answeredQuestions: 5,
        totalQuestions: 5,
        strengths: ['Good understanding'],
        improvementAreas: []
      }

      const insights = getCompetencyInsights(highScore)
      expect(insights).toContain(expect.stringMatching(/excellent|advanced/i))
    })

    test('should generate insights for low scores', () => {
      const lowScore = {
        area: 'electrical_knowledge' as const,
        score: 25,
        maxPossible: 100,
        answeredQuestions: 3,
        totalQuestions: 5,
        strengths: [],
        improvementAreas: ['Basic concepts']
      }

      const insights = getCompetencyInsights(lowScore)
      expect(insights.length).toBeGreaterThan(0)
    })

    test('should suggest completing all questions when incomplete', () => {
      const incompleteScore = {
        area: 'computer_literacy' as const,
        score: 70,
        maxPossible: 100,
        answeredQuestions: 3,
        totalQuestions: 5,
        strengths: [],
        improvementAreas: []
      }

      const insights = getCompetencyInsights(incompleteScore)
      expect(insights.some(insight => insight.includes('completing all'))).toBe(true)
    })
  })

  describe('generateLearningRecommendations', () => {
    test('should generate recommendations based on overall score', () => {
      const results = calculateAssessmentResults(mockQuestions, mockAnswers)
      const recommendations = generateLearningRecommendations(results)

      expect(recommendations.length).toBeGreaterThan(0)
      expect(recommendations.every(rec => typeof rec === 'string')).toBe(true)
    })

    test('should include time-based recommendations', () => {
      // Create results with fast completion time
      const fastAnswers = mockAnswers.map(answer => ({
        ...answer,
        timeSpent: 15 // Very fast
      }))

      const results = calculateAssessmentResults(mockQuestions, fastAnswers)
      const recommendations = generateLearningRecommendations(results)

      expect(recommendations.some(rec => rec.includes('quickly'))).toBe(true)
    })
  })

  describe('formatScoreForDisplay', () => {
    test('should format scores with appropriate labels', () => {
      expect(formatScoreForDisplay(95)).toBe('95% - Excellent')
      expect(formatScoreForDisplay(85)).toBe('85% - Good')
      expect(formatScoreForDisplay(75)).toBe('75% - Fair')
      expect(formatScoreForDisplay(65)).toBe('65% - Developing')
      expect(formatScoreForDisplay(45)).toBe('45% - Needs Improvement')
    })

    test('should handle edge cases', () => {
      expect(formatScoreForDisplay(100)).toBe('100% - Excellent')
      expect(formatScoreForDisplay(0)).toBe('0% - Needs Improvement')
    })
  })
})