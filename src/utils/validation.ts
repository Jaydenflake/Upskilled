import { UserRegistrationData, ValidationError } from '../types/auth'

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }

  if (!/(?=.*[a-z])/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }

  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }

  if (!/(?=.*\d)/.test(password)) {
    errors.push('Password must contain at least one number')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateRegistrationForm = (data: UserRegistrationData): ValidationError[] => {
  const errors: ValidationError[] = []

  // Email validation
  if (!data.email.trim()) {
    errors.push({ field: 'email', message: 'Email is required' })
  } else if (!validateEmail(data.email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address' })
  }

  // Password validation
  if (!data.password) {
    errors.push({ field: 'password', message: 'Password is required' })
  } else {
    const passwordValidation = validatePassword(data.password)
    if (!passwordValidation.isValid) {
      passwordValidation.errors.forEach(error => {
        errors.push({ field: 'password', message: error })
      })
    }
  }

  // Full name validation
  if (!data.fullName.trim()) {
    errors.push({ field: 'fullName', message: 'Full name is required' })
  } else if (data.fullName.trim().length < 2) {
    errors.push({ field: 'fullName', message: 'Full name must be at least 2 characters long' })
  }

  return errors
}

export const getPasswordStrength = (password: string): 'weak' | 'medium' | 'strong' => {
  const validation = validatePassword(password)

  if (password.length < 8) return 'weak'
  if (validation.errors.length > 1) return 'weak'
  if (validation.errors.length === 1) return 'medium'

  // Additional strength checks for strong password
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)
  const hasMultipleNumbers = (password.match(/\d/g) || []).length >= 2

  if (hasSpecialChar && hasMultipleNumbers && password.length >= 12) {
    return 'strong'
  }

  return validation.isValid ? 'medium' : 'weak'
}