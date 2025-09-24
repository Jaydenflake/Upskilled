export interface CareerRole {
  id: string
  title: string
  category: CareerCategory
  description: string
  detailedDescription: string

  // Compensation and Growth
  salaryRange: {
    min: number
    max: number
    median: number
    currency: string
  }
  jobGrowthRate: string
  jobOutlook: 'declining' | 'stable' | 'growing' | 'fast_growing'

  // Skills and Requirements
  requiredSkills: string[]
  preferredSkills: string[]
  competencyRequirements: {
    mechanical_aptitude: number // 0-5 scale
    electrical_knowledge: number
    computer_literacy: number
    problem_solving: number
  }

  // Education and Certification
  educationLevel: 'high_school' | 'associate' | 'bachelor' | 'certification'
  requiredCertifications: string[]
  recommendedCertifications: string[]

  // Work Environment
  workEnvironment: string[]
  physicalRequirements: string[]
  scheduleTypes: string[]

  // Career Path
  entryLevel: boolean
  careerProgression: string[]
  relatedRoles: string[]

  // Industry Information
  industries: string[]
  companyTypes: string[]
  geographicDemand: string[]

  // Additional Data
  averageExperience: string
  jobSatisfactionRating: number // 1-5
  workLifeBalance: number // 1-5
  demandLevel: 'low' | 'moderate' | 'high' | 'very_high'
}

export type CareerCategory =
  | 'automation_control'
  | 'quality_assurance'
  | 'maintenance_repair'
  | 'process_improvement'
  | 'production_operations'
  | 'safety_compliance'

export interface CareerInterest {
  userId?: string
  selectedRoles: string[]
  interestedCategories: CareerCategory[]
  preferences: CareerPreferences
  explorationComplete: boolean
  timestamp: Date
}

export interface CareerPreferences {
  prioritizesSalary: boolean
  prioritizesGrowth: boolean
  prioritizesWorkLifeBalance: boolean
  prioritizesJobSecurity: boolean
  willingToTravel: boolean
  prefersRemoteWork: boolean
  comfortWithPhysicalWork: boolean
  interestedInLeadership: boolean
  prefersTeamWork: boolean
  prefersIndependentWork: boolean
}

export interface CareerMatch {
  role: CareerRole
  matchScore: number // 0-100
  matchReasons: string[]
  skillsAlignment: {
    strengths: string[]
    gaps: string[]
    developmentNeeded: string[]
  }
  recommendedLevel: 'entry' | 'mid' | 'senior'
  timeToQualification: string
}

export interface CareerExplorationSession {
  userId?: string
  startedAt: Date
  currentStep: number
  viewedRoles: string[]
  selectedInterests: string[]
  preferences: Partial<CareerPreferences>
  isComplete: boolean
}