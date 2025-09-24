export type QuestionType = 'multiple_choice' | 'true_false' | 'scale' | 'ranking'

export type CompetencyArea = 'mechanical_aptitude' | 'electrical_knowledge' | 'computer_literacy' | 'problem_solving'

export interface AssessmentQuestion {
  id: string
  type: QuestionType
  competencyArea: CompetencyArea
  question: string
  options?: string[]
  correctAnswer?: string | number
  weight: number
  timeLimit?: number // in seconds
  hint?: string
  explanation?: string
}

export interface AssessmentAnswer {
  questionId: string
  answer: string | number | string[]
  timeSpent: number
  confidence?: number // 1-5 scale
  timestamp: Date
}

export interface CompetencyScore {
  area: CompetencyArea
  score: number // 0-100
  maxPossible: number
  answeredQuestions: number
  totalQuestions: number
  strengths: string[]
  improvementAreas: string[]
}

export interface AssessmentResults {
  userId?: string
  overallScore: number
  competencyScores: CompetencyScore[]
  totalQuestions: number
  answeredQuestions: number
  correctAnswers: number
  timeSpent: number // total time in seconds
  completedAt: Date
  strengths: string[]
  improvementAreas: string[]
  recommendedStartingLevel: 'beginner' | 'intermediate' | 'advanced'
}

export interface AssessmentProgress {
  currentQuestionIndex: number
  answeredQuestions: AssessmentAnswer[]
  startedAt: Date
  timeRemaining?: number
  isComplete: boolean
  canNavigateBack: boolean
}

export interface AssessmentSession {
  id: string
  userId?: string
  questions: AssessmentQuestion[]
  answers: AssessmentAnswer[]
  progress: AssessmentProgress
  results?: AssessmentResults
  metadata: {
    browser: string
    device: string
    startedAt: Date
    lastActivity: Date
  }
}