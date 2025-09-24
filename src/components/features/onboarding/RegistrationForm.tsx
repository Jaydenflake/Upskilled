import React, { useState, useCallback } from 'react'
import { UserRegistrationData, ValidationError } from '../../../types/auth'
import { validateRegistrationForm, getPasswordStrength } from '../../../utils/validation'

interface RegistrationFormProps {
  onRegistrationComplete: (userData: UserRegistrationData) => Promise<void>
  loading: boolean
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onRegistrationComplete,
  loading
}) => {
  const [formData, setFormData] = useState<UserRegistrationData>({
    email: '',
    password: '',
    fullName: '',
    currentJobTitle: ''
  })

  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([])
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const passwordStrength = getPasswordStrength(formData.password)

  const handleInputChange = useCallback((field: keyof UserRegistrationData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))

    // Clear validation errors for this field when user starts typing
    if (validationErrors.some(error => error.field === field)) {
      setValidationErrors(prev => prev.filter(error => error.field !== field))
    }
  }, [validationErrors])

  const handleBlur = useCallback((field: keyof UserRegistrationData) => {
    setTouched(prev => ({ ...prev, [field]: true }))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Mark all fields as touched
    setTouched({
      email: true,
      password: true,
      fullName: true,
      currentJobTitle: true
    })

    // Validate form
    const errors = validateRegistrationForm(formData)
    if (errors.length > 0) {
      setValidationErrors(errors)
      return
    }

    try {
      await onRegistrationComplete(formData)
    } catch (error) {
      console.error('Registration failed:', error)
    }
  }

  const getFieldError = (field: string) => {
    return validationErrors.find(error => error.field === field)?.message
  }

  const shouldShowError = (field: string) => {
    return touched[field] && getFieldError(field)
  }

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case 'weak': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'strong': return 'bg-green-500'
      default: return 'bg-gray-300'
    }
  }

  const getPasswordStrengthWidth = () => {
    switch (passwordStrength) {
      case 'weak': return '33%'
      case 'medium': return '66%'
      case 'strong': return '100%'
      default: return '0%'
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white shadow-lg rounded-lg px-8 py-6">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
          <p className="mt-2 text-gray-600">
            Start your journey to a manufacturing career
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name Field */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              onBlur={() => handleBlur('fullName')}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                shouldShowError('fullName') ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter your full name"
              disabled={loading}
              aria-describedby={shouldShowError('fullName') ? 'fullName-error' : undefined}
            />
            {shouldShowError('fullName') && (
              <p id="fullName-error" className="mt-1 text-sm text-red-600">
                {getFieldError('fullName')}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                shouldShowError('email') ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter your email address"
              disabled={loading}
              aria-describedby={shouldShowError('email') ? 'email-error' : undefined}
            />
            {shouldShowError('email') && (
              <p id="email-error" className="mt-1 text-sm text-red-600">
                {getFieldError('email')}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password *
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                onBlur={() => handleBlur('password')}
                className={`w-full px-3 py-2 pr-10 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  shouldShowError('password') ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your password"
                disabled={loading}
                aria-describedby={shouldShowError('password') ? 'password-error' : 'password-strength'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <span className="text-gray-400 text-sm">
                  {showPassword ? 'Hide' : 'Show'}
                </span>
              </button>
            </div>

            {/* Password Strength Indicator */}
            {formData.password && (
              <div id="password-strength" className="mt-2">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Password strength</span>
                  <span className="capitalize">{passwordStrength}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                    style={{ width: getPasswordStrengthWidth() }}
                  />
                </div>
              </div>
            )}

            {shouldShowError('password') && (
              <p id="password-error" className="mt-1 text-sm text-red-600">
                {getFieldError('password')}
              </p>
            )}
          </div>

          {/* Current Job Title Field (Optional) */}
          <div>
            <label htmlFor="currentJobTitle" className="block text-sm font-medium text-gray-700 mb-1">
              Current Job Title
              <span className="text-gray-400 ml-1">(Optional)</span>
            </label>
            <input
              id="currentJobTitle"
              type="text"
              value={formData.currentJobTitle}
              onChange={(e) => handleInputChange('currentJobTitle', e.target.value)}
              onBlur={() => handleBlur('currentJobTitle')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Customer Service Representative"
              disabled={loading}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <a href="/auth/login" className="font-medium text-blue-600 hover:text-blue-500">
              Sign in here
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegistrationForm