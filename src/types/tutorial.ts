export interface TutorialStep {
  id: string
  title: string
  content: string
  illustration?: string
  interactiveDemo?: boolean
  duration?: number // in seconds
}

export interface TutorialProgress {
  currentStep: number
  completedSteps: string[]
  totalSteps: number
  startedAt: Date
  completedAt?: Date
}

export interface FeatureHighlight {
  feature: string
  description: string
  icon: string
  benefits: string[]
}

export interface ManufacturingCareerPath {
  title: string
  description: string
  averageSalary: string
  jobGrowth: string
  keySkills: string[]
}

export interface TutorialContent {
  welcomeMessage: string
  programOverview: string
  features: FeatureHighlight[]
  careerPaths: ManufacturingCareerPath[]
  nextStepsMessage: string
}