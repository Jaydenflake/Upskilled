export interface UserRegistrationData {
  email: string
  password: string
  fullName: string
  currentJobTitle?: string
}

export interface ValidationError {
  field: string
  message: string
}

export interface RegistrationResponse {
  success: boolean
  user?: {
    id: string
    email: string
    emailConfirmed: boolean
  }
  error?: string
  validationErrors?: ValidationError[]
}

export interface PrivacySettings {
  allowEmployerVisibility: boolean
  shareAssessmentResults: boolean
  receiveJobRecommendations: boolean
  marketingCommunications: boolean
}