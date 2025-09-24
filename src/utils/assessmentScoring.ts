import { AssessmentQuestion, AssessmentAnswer, AssessmentResults, CompetencyScore, CompetencyArea } from '../types/assessment'

export interface ScoringOptions {
  penalizeIncorrect?: boolean
  timeBonus?: boolean
  confidenceWeight?: number
}

const COMPETENCY_THRESHOLDS = {
  beginner: 40,
  intermediate: 70,
  advanced: 85
}

const COMPETENCY_LABELS: Record<CompetencyArea, string> = {
  mechanical_aptitude: 'Mechanical Aptitude',
  electrical_knowledge: 'Electrical Knowledge',
  computer_literacy: 'Computer Literacy',
  problem_solving: 'Problem Solving'
}

export const calculateAssessmentResults = (
  questions: AssessmentQuestion[],
  answers: AssessmentAnswer[],
  options: ScoringOptions = {}
): AssessmentResults => {
  const { penalizeIncorrect = false, timeBonus = true, confidenceWeight = 0.1 } = options

  // Calculate scores by competency area
  const competencyScores: CompetencyScore[] = []
  const areas: CompetencyArea[] = ['mechanical_aptitude', 'electrical_knowledge', 'computer_literacy', 'problem_solving']

  let totalScore = 0
  let totalWeight = 0
  let correctAnswers = 0
  let totalTimeSpent = 0

  areas.forEach(area => {
    const areaQuestions = questions.filter(q => q.competencyArea === area)
    const areaAnswers = answers.filter(answer =>
      areaQuestions.some(q => q.id === answer.questionId)
    )

    let areaScore = 0
    let areaMaxPossible = 0
    const areaStrengths: string[] = []
    const areaImprovements: string[] = []

    areaQuestions.forEach(question => {
      const answer = areaAnswers.find(a => a.questionId === question.id)
      areaMaxPossible += question.weight * 100

      if (answer) {
        let questionScore = 0
        totalTimeSpent += answer.timeSpent

        // Calculate base score
        if (question.type === 'scale') {
          // Scale questions (1-5) are scored as percentage
          const scaleValue = Number(answer.answer)
          questionScore = (scaleValue / 5) * 100
        } else if (question.correctAnswer !== undefined) {
          // Questions with correct answers
          const isCorrect = String(answer.answer).toLowerCase() === String(question.correctAnswer).toLowerCase()
          if (isCorrect) {
            questionScore = 100
            correctAnswers++
          } else if (penalizeIncorrect) {
            questionScore = -20 // Small penalty for incorrect answers
          }
        }

        // Apply time bonus (if enabled and question has time limit)
        if (timeBonus && question.timeLimit && answer.timeSpent < question.timeLimit) {
          const timeEfficiency = 1 - (answer.timeSpent / question.timeLimit)
          questionScore += questionScore * timeEfficiency * 0.1 // 10% bonus for speed
        }

        // Apply confidence weighting
        if (answer.confidence && confidenceWeight > 0) {
          const confidenceFactor = (answer.confidence / 5) * confidenceWeight
          questionScore += questionScore * confidenceFactor
        }

        // Ensure score is within bounds
        questionScore = Math.max(0, Math.min(100, questionScore))

        const weightedScore = questionScore * question.weight
        areaScore += weightedScore
        totalScore += weightedScore
        totalWeight += question.weight

        // Identify strengths and improvements
        if (questionScore >= 80) {
          if (question.explanation) {
            areaStrengths.push(question.explanation.split('.')[0])
          }
        } else if (questionScore < 50) {
          if (question.explanation) {
            areaImprovements.push(question.explanation.split('.')[0])
          }
        }
      }
    })

    // Calculate final area score as percentage
    const finalAreaScore = areaMaxPossible > 0 ? (areaScore / areaMaxPossible) * 100 : 0

    competencyScores.push({
      area,
      score: Math.round(finalAreaScore),
      maxPossible: areaMaxPossible,
      answeredQuestions: areaAnswers.length,
      totalQuestions: areaQuestions.length,
      strengths: areaStrengths,
      improvementAreas: areaImprovements
    })
  })

  // Calculate overall score
  const overallScore = totalWeight > 0 ? Math.round((totalScore / (totalWeight * 100)) * 100) : 0

  // Determine recommended starting level
  let recommendedStartingLevel: 'beginner' | 'intermediate' | 'advanced' = 'beginner'
  if (overallScore >= COMPETENCY_THRESHOLDS.advanced) {
    recommendedStartingLevel = 'advanced'
  } else if (overallScore >= COMPETENCY_THRESHOLDS.intermediate) {
    recommendedStartingLevel = 'intermediate'
  }

  // Aggregate strengths and improvement areas
  const allStrengths = competencyScores.flatMap(cs => cs.strengths)
  const allImprovements = competencyScores.flatMap(cs => cs.improvementAreas)

  return {
    overallScore,
    competencyScores,
    totalQuestions: questions.length,
    answeredQuestions: answers.length,
    correctAnswers,
    timeSpent: totalTimeSpent,
    completedAt: new Date(),
    strengths: [...new Set(allStrengths)], // Remove duplicates
    improvementAreas: [...new Set(allImprovements)], // Remove duplicates
    recommendedStartingLevel
  }
}

export const getCompetencyInsights = (score: CompetencyScore): string[] => {
  const insights: string[] = []
  const { area, score: areaScore, answeredQuestions, totalQuestions } = score

  const areaName = COMPETENCY_LABELS[area]
  const completionRate = totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0

  if (completionRate < 100) {
    insights.push(`Consider completing all ${areaName} questions for a more accurate assessment.`)
  }

  if (areaScore >= COMPETENCY_THRESHOLDS.advanced) {
    insights.push(`Excellent ${areaName} skills! You're ready for advanced topics.`)
  } else if (areaScore >= COMPETENCY_THRESHOLDS.intermediate) {
    insights.push(`Good ${areaName} foundation. Focus on advanced concepts to excel.`)
  } else if (areaScore >= COMPETENCY_THRESHOLDS.beginner) {
    insights.push(`Basic ${areaName} understanding. Recommended to start with fundamental courses.`)
  } else {
    insights.push(`${areaName} needs significant development. Start with introductory materials.`)
  }

  return insights
}

export const generateLearningRecommendations = (results: AssessmentResults): string[] => {
  const recommendations: string[] = []

  // Overall recommendations based on score
  if (results.overallScore >= 80) {
    recommendations.push('You have strong technical foundations. Consider specialized advanced certifications.')
  } else if (results.overallScore >= 60) {
    recommendations.push('You have good basic skills. Focus on areas needing improvement while building advanced skills in your strengths.')
  } else if (results.overallScore >= 40) {
    recommendations.push('Start with fundamental courses to build a solid foundation before advancing to specialized topics.')
  } else {
    recommendations.push('Begin with introductory manufacturing concepts and basic technical skills development.')
  }

  // Specific area recommendations
  results.competencyScores.forEach(score => {
    const areaInsights = getCompetencyInsights(score)
    recommendations.push(...areaInsights)
  })

  // Time-based recommendations
  const avgTimePerQuestion = results.timeSpent / results.answeredQuestions
  if (avgTimePerQuestion < 30) {
    recommendations.push('You work quickly through problems. Consider courses that challenge your speed and accuracy.')
  } else if (avgTimePerQuestion > 120) {
    recommendations.push('Take time to review fundamental concepts to build confidence and speed.')
  }

  return recommendations
}

export const formatScoreForDisplay = (score: number): string => {
  if (score >= 90) return `${score}% - Excellent`
  if (score >= 80) return `${score}% - Good`
  if (score >= 70) return `${score}% - Fair`
  if (score >= 60) return `${score}% - Developing`
  return `${score}% - Needs Improvement`
}

export const getSkillLevelDescription = (level: 'beginner' | 'intermediate' | 'advanced'): string => {
  const descriptions = {
    beginner: 'Start with fundamental concepts and basic skills development',
    intermediate: 'Build on existing knowledge with practical applications and certifications',
    advanced: 'Focus on specialized skills and leadership development opportunities'
  }
  return descriptions[level]
}