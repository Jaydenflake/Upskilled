import {
  validateEmail,
  validatePassword,
  validateRegistrationForm,
  getPasswordStrength
} from '../../src/utils/validation'
import { UserRegistrationData } from '../../src/types/auth'

describe('Email Validation', () => {
  test('should validate correct email formats', () => {
    expect(validateEmail('user@example.com')).toBe(true)
    expect(validateEmail('test.user+tag@domain.co.uk')).toBe(true)
    expect(validateEmail('user123@test-domain.com')).toBe(true)
  })

  test('should reject invalid email formats', () => {
    expect(validateEmail('invalid-email')).toBe(false)
    expect(validateEmail('user@')).toBe(false)
    expect(validateEmail('@domain.com')).toBe(false)
    expect(validateEmail('user.domain.com')).toBe(false)
    expect(validateEmail('')).toBe(false)
    expect(validateEmail('user @domain.com')).toBe(false)
  })
})

describe('Password Validation', () => {
  test('should validate strong passwords', () => {
    const result = validatePassword('StrongPass123')
    expect(result.isValid).toBe(true)
    expect(result.errors).toHaveLength(0)
  })

  test('should reject passwords that are too short', () => {
    const result = validatePassword('Short1')
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Password must be at least 8 characters long')
  })

  test('should require lowercase letters', () => {
    const result = validatePassword('PASSWORD123')
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Password must contain at least one lowercase letter')
  })

  test('should require uppercase letters', () => {
    const result = validatePassword('password123')
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Password must contain at least one uppercase letter')
  })

  test('should require numbers', () => {
    const result = validatePassword('PasswordOnly')
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Password must contain at least one number')
  })

  test('should return multiple errors for invalid passwords', () => {
    const result = validatePassword('pass')
    expect(result.isValid).toBe(false)
    expect(result.errors.length).toBeGreaterThan(1)
  })
})

describe('Password Strength', () => {
  test('should rate weak passwords correctly', () => {
    expect(getPasswordStrength('weak')).toBe('weak')
    expect(getPasswordStrength('Password')).toBe('weak')
    expect(getPasswordStrength('12345678')).toBe('weak')
  })

  test('should rate medium passwords correctly', () => {
    expect(getPasswordStrength('Password1')).toBe('medium')
    expect(getPasswordStrength('myPassword123')).toBe('medium')
  })

  test('should rate strong passwords correctly', () => {
    expect(getPasswordStrength('MyVerySecure123!@#Password')).toBe('strong')
    expect(getPasswordStrength('Strong!Pass123456')).toBe('strong')
  })
})

describe('Registration Form Validation', () => {
  const validData: UserRegistrationData = {
    email: 'user@example.com',
    password: 'ValidPass123',
    fullName: 'John Doe',
    currentJobTitle: 'Customer Service Rep'
  }

  test('should validate correct registration data', () => {
    const errors = validateRegistrationForm(validData)
    expect(errors).toHaveLength(0)
  })

  test('should require email', () => {
    const data = { ...validData, email: '' }
    const errors = validateRegistrationForm(data)
    expect(errors.some(e => e.field === 'email' && e.message === 'Email is required')).toBe(true)
  })

  test('should require valid email format', () => {
    const data = { ...validData, email: 'invalid-email' }
    const errors = validateRegistrationForm(data)
    expect(errors.some(e => e.field === 'email' && e.message === 'Please enter a valid email address')).toBe(true)
  })

  test('should require password', () => {
    const data = { ...validData, password: '' }
    const errors = validateRegistrationForm(data)
    expect(errors.some(e => e.field === 'password' && e.message === 'Password is required')).toBe(true)
  })

  test('should validate password strength', () => {
    const data = { ...validData, password: 'weak' }
    const errors = validateRegistrationForm(data)
    expect(errors.some(e => e.field === 'password')).toBe(true)
  })

  test('should require full name', () => {
    const data = { ...validData, fullName: '' }
    const errors = validateRegistrationForm(data)
    expect(errors.some(e => e.field === 'fullName' && e.message === 'Full name is required')).toBe(true)
  })

  test('should require full name to be at least 2 characters', () => {
    const data = { ...validData, fullName: 'A' }
    const errors = validateRegistrationForm(data)
    expect(errors.some(e => e.field === 'fullName' && e.message === 'Full name must be at least 2 characters long')).toBe(true)
  })

  test('should allow optional current job title', () => {
    const data = { ...validData, currentJobTitle: '' }
    const errors = validateRegistrationForm(data)
    expect(errors).toHaveLength(0)
  })

  test('should handle whitespace in names', () => {
    const data = { ...validData, fullName: '   ' }
    const errors = validateRegistrationForm(data)
    expect(errors.some(e => e.field === 'fullName')).toBe(true)
  })

  test('should trim and validate email', () => {
    const data = { ...validData, email: '   user@example.com   ' }
    const errors = validateRegistrationForm(data)
    expect(errors).toHaveLength(0)
  })
})