export type LearningStyleType =
  | 'visual'
  | 'hands_on'
  | 'reading'
  | 'video'
  | 'group_collaboration'
  | 'audio'
  | 'kinesthetic'

export type LearningPace = 'self_paced' | 'structured' | 'accelerated' | 'flexible'

export interface LearningStyle {
  type: LearningStyleType
  name: string
  description: string
  icon: string
  examples: string[]
  benefits: string[]
  idealFor: string[]
}

export interface LearningPreferences {
  userId?: string
  styles: {
    [K in LearningStyleType]: number // 0-5 rating scale
  }
  preferredPace: LearningPace
  timeCommitment: {
    hoursPerWeek: number
    preferredSchedule: 'morning' | 'afternoon' | 'evening' | 'flexible'
    consistentTime: boolean
  }
  contentPreferences: {
    detailLevel: 'overview' | 'moderate' | 'comprehensive'
    practiceFrequency: 'minimal' | 'moderate' | 'extensive'
    feedbackStyle: 'immediate' | 'periodic' | 'final_assessment'
  }
  environmentPreferences: {
    quietSpace: boolean
    backgroundMusic: boolean
    groupSetting: boolean
    mentorSupport: boolean
  }
  accessibility: {
    needsCaptions: boolean
    prefersLargeText: boolean
    needsAudioDescription: boolean
    requiresKeyboardOnly: boolean
  }
  motivation: {
    rewardsImportant: boolean
    competitionMotivating: boolean
    progressTracking: boolean
    socialRecognition: boolean
  }
  completedAt?: Date
}

export interface LearningStyleRecommendation {
  style: LearningStyleType
  score: number
  reasoning: string[]
  contentTypes: string[]
  studyTips: string[]
}

export interface BlendedLearningPlan {
  primaryStyle: LearningStyleType
  secondaryStyles: LearningStyleType[]
  contentMix: {
    [K in LearningStyleType]?: number // percentage of content
  }
  recommendedSequence: string[]
  studyStrategy: string
}