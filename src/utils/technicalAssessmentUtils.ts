import {
  TechnicalAssessmentResults,
  TechnicalKnowledgeInsights,
  AdvancedPlacementRecommendation,
  TechnicalKnowledgeCategory,
  TECHNICAL_ASSESSMENT_CONFIG
} from '../types/technical'

export const generateTechnicalInsights = (
  results: TechnicalAssessmentResults
): TechnicalKnowledgeInsights => {
  const { overallScore, categoryScores, knowledgeGaps, advancedPlacements } = results

  // Determine strong areas (>= 75%)
  const strongAreas: string[] = []
  const improvementAreas: string[] = []

  Object.entries(categoryScores).forEach(([category, score]) => {
    if (score && score >= 75) {
      strongAreas.push(formatCategoryName(category as TechnicalKnowledgeCategory))
    } else if (score && score < 60) {
      improvementAreas.push(formatCategoryName(category as TechnicalKnowledgeCategory))
    }
  })

  // Generate suggested modules based on gaps
  const suggestedModules = generateSuggestedModules(knowledgeGaps, categoryScores)

  // Generate skip recommendations for advanced areas
  const skipRecommendations = generateSkipRecommendations(advancedPlacements, categoryScores)

  // Estimate learning time based on gaps and overall score
  const estimatedLearningTime = estimateLearningTime(overallScore, knowledgeGaps.length)

  return {
    strongAreas,
    improvementAreas,
    suggestedModules,
    skipRecommendations,
    estimatedLearningTime
  }
}

export const generateAdvancedPlacements = (
  results: TechnicalAssessmentResults
): AdvancedPlacementRecommendation[] => {
  const recommendations: AdvancedPlacementRecommendation[] = []

  results.advancedPlacements.forEach(category => {
    const score = results.categoryScores[category as TechnicalKnowledgeCategory]
    if (score && score >= TECHNICAL_ASSESSMENT_CONFIG.advancedPlacementThreshold) {
      const recommendation = createAdvancedPlacementRecommendation(
        category as TechnicalKnowledgeCategory,
        score
      )
      if (recommendation) {
        recommendations.push(recommendation)
      }
    }
  })

  return recommendations
}

export const formatCategoryName = (category: TechnicalKnowledgeCategory): string => {
  const categoryNames: Record<TechnicalKnowledgeCategory, string> = {
    manufacturing_basics: 'Manufacturing Basics',
    safety_protocols: 'Safety Protocols',
    technical_mathematics: 'Technical Mathematics',
    blueprint_reading: 'Blueprint Reading',
    quality_control: 'Quality Control'
  }

  return categoryNames[category] || category.replace(/_/g, ' ')
}

const generateSuggestedModules = (
  knowledgeGaps: string[],
  categoryScores: { [key: string]: number }
): string[] => {
  const moduleMap: Record<string, string[]> = {
    manufacturing_basics: [
      'Introduction to Manufacturing Processes',
      'Preventive Maintenance Fundamentals',
      'Lean Manufacturing Principles',
      'Production Planning Basics'
    ],
    safety_protocols: [
      'Workplace Safety Fundamentals',
      'Hazardous Material Handling',
      'Lockout/Tagout Procedures',
      'Personal Protective Equipment'
    ],
    technical_mathematics: [
      'Manufacturing Mathematics',
      'Measurement and Calculation',
      'Statistical Process Control',
      'Geometric Calculations'
    ],
    blueprint_reading: [
      'Technical Drawing Fundamentals',
      'Blueprint Symbols and Conventions',
      'Dimensional Analysis',
      'Geometric Tolerancing'
    ],
    quality_control: [
      'Quality Management Systems',
      'Statistical Quality Control',
      'Six Sigma Introduction',
      'Inspection and Testing Methods'
    ]
  }

  const suggestedModules: string[] = []

  knowledgeGaps.forEach(gap => {
    const modules = moduleMap[gap] || []

    // Prioritize basic modules for low scores, advanced for medium scores
    const score = categoryScores[gap] || 0
    if (score < 40) {
      // Very low score - suggest foundational modules
      suggestedModules.push(...modules.slice(0, 2))
    } else if (score < 60) {
      // Medium-low score - suggest targeted improvement
      suggestedModules.push(...modules.slice(1, 3))
    }
  })

  return [...new Set(suggestedModules)] // Remove duplicates
}

const generateSkipRecommendations = (
  advancedPlacements: string[],
  categoryScores: { [key: string]: number }
): string[] => {
  const skipMap: Record<string, string[]> = {
    manufacturing_basics: [
      'Basic Manufacturing Overview',
      'Introduction to Production Systems',
      'Fundamentals of Manufacturing Processes'
    ],
    safety_protocols: [
      'Basic Safety Orientation',
      'Introduction to Workplace Safety',
      'Basic PPE Training'
    ],
    technical_mathematics: [
      'Basic Math for Manufacturing',
      'Introduction to Measurements',
      'Elementary Calculations'
    ],
    blueprint_reading: [
      'Introduction to Technical Drawings',
      'Basic Blueprint Reading',
      'Fundamental Drawing Conventions'
    ],
    quality_control: [
      'Introduction to Quality',
      'Basic Quality Concepts',
      'Elementary Quality Control'
    ]
  }

  const skipRecommendations: string[] = []

  advancedPlacements.forEach(category => {
    const score = categoryScores[category] || 0
    const modules = skipMap[category] || []

    if (score >= 90) {
      // Very high score - can skip all basic modules
      skipRecommendations.push(...modules)
    } else if (score >= 85) {
      // High score - can skip some basic modules
      skipRecommendations.push(...modules.slice(0, 2))
    }
  })

  return [...new Set(skipRecommendations)]
}

const estimateLearningTime = (overallScore: number, gapCount: number): number => {
  let baseHours = 40 // Base learning time in hours

  // Adjust based on overall score
  if (overallScore >= 80) {
    baseHours *= 0.6 // Can learn faster with good foundation
  } else if (overallScore >= 60) {
    baseHours *= 0.8 // Moderate foundation
  } else if (overallScore < 40) {
    baseHours *= 1.4 // Needs more foundational work
  }

  // Adjust based on number of knowledge gaps
  baseHours += gapCount * 8 // Add 8 hours per gap area

  return Math.round(baseHours)
}

const createAdvancedPlacementRecommendation = (
  category: TechnicalKnowledgeCategory,
  score: number
): AdvancedPlacementRecommendation | null => {
  const placementMap: Record<TechnicalKnowledgeCategory, AdvancedPlacementRecommendation> = {
    manufacturing_basics: {
      module: 'Advanced Manufacturing Systems',
      reason: 'Strong foundation in manufacturing basics demonstrated',
      prerequisites: ['Complete safety certification'],
      alternativeStartingPoint: 'Intermediate Production Planning'
    },
    safety_protocols: {
      module: 'Advanced Safety Management',
      reason: 'Excellent safety knowledge demonstrated',
      prerequisites: ['Basic manufacturing orientation'],
      alternativeStartingPoint: 'Incident Investigation and Analysis'
    },
    technical_mathematics: {
      module: 'Advanced Statistical Analysis',
      reason: 'Strong mathematical foundation for manufacturing applications',
      prerequisites: ['Quality control basics'],
      alternativeStartingPoint: 'Six Sigma Green Belt Preparation'
    },
    blueprint_reading: {
      module: 'Advanced Technical Drawings',
      reason: 'Proficient in blueprint interpretation',
      prerequisites: ['CAD software introduction'],
      alternativeStartingPoint: 'Geometric Dimensioning and Tolerancing'
    },
    quality_control: {
      module: 'Advanced Quality Systems',
      reason: 'Solid understanding of quality principles',
      prerequisites: ['Statistical methods'],
      alternativeStartingPoint: 'ISO Standards Implementation'
    }
  }

  if (score >= TECHNICAL_ASSESSMENT_CONFIG.advancedPlacementThreshold) {
    return placementMap[category]
  }

  return null
}

export const calculateTimeToComplete = (
  results: TechnicalAssessmentResults,
  studyHoursPerWeek: number = 10
): { weeks: number; months: number } => {
  const insights = generateTechnicalInsights(results)
  const totalHours = insights.estimatedLearningTime

  const weeks = Math.ceil(totalHours / studyHoursPerWeek)
  const months = Math.ceil(weeks / 4.33) // Average weeks per month

  return { weeks, months }
}

export const getPriorityLearningOrder = (
  results: TechnicalAssessmentResults
): string[] => {
  const { categoryScores } = results

  // Sort categories by score (lowest first) to prioritize areas needing most work
  const sortedCategories = Object.entries(categoryScores)
    .filter(([_, score]) => score !== undefined)
    .sort(([, a], [, b]) => (a || 0) - (b || 0))
    .map(([category]) => formatCategoryName(category as TechnicalKnowledgeCategory))

  return sortedCategories
}