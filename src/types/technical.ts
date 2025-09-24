export type TechnicalKnowledgeCategory =
  | 'manufacturing_basics'
  | 'safety_protocols'
  | 'technical_mathematics'
  | 'blueprint_reading'
  | 'quality_control'

export type QuestionDifficulty = 'basic' | 'intermediate' | 'advanced'

export interface TechnicalKnowledgeQuestion {
  id: string
  category: TechnicalKnowledgeCategory
  question: string
  type: 'multiple_choice' | 'numeric' | 'true_false'
  options?: string[] // For multiple choice questions
  correctAnswer: number | string
  tolerance?: number // For numeric questions (acceptable margin of error)
  difficulty: QuestionDifficulty
  timeAllowed: number // seconds
  explanation?: string
}

export interface TechnicalAssessmentResults {
  userId: string
  overallScore: number // 0-100
  categoryScores: {
    [K in TechnicalKnowledgeCategory]?: number
  }
  knowledgeGaps: string[] // Categories with scores < 60%
  advancedPlacements: string[] // Categories with scores >= 85%
  recommendations: string[]
  totalTimeMinutes: number
  completedAt: Date
}

export interface TechnicalTestPreferences {
  skipIntroductoryModules: boolean
  focusAreas: TechnicalKnowledgeCategory[]
  advancedStartingPoints: string[]
  customLearningPath: boolean
}

export interface TechnicalAssessmentConfig {
  minimumPassingScore: number
  advancedPlacementThreshold: number
  knowledgeGapThreshold: number
  questionsPerCategory: number
  totalTimeLimit: number // minutes
}

// Predefined assessment configurations
export const TECHNICAL_ASSESSMENT_CONFIG: TechnicalAssessmentConfig = {
  minimumPassingScore: 60,
  advancedPlacementThreshold: 85,
  knowledgeGapThreshold: 60,
  questionsPerCategory: 3,
  totalTimeLimit: 25
}

export interface TechnicalKnowledgeInsights {
  strongAreas: string[]
  improvementAreas: string[]
  suggestedModules: string[]
  skipRecommendations: string[]
  estimatedLearningTime: number // hours
}

export interface AdvancedPlacementRecommendation {
  module: string
  reason: string
  prerequisites: string[]
  alternativeStartingPoint: string
}