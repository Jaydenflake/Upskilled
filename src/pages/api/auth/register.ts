import { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'
import { UserRegistrationData, RegistrationResponse, ValidationError } from '../../../types/auth'
import { validateRegistrationForm } from '../../../utils/validation'

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<RegistrationResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed'
    })
  }

  try {
    const userData: UserRegistrationData = req.body

    // Validate input data
    const validationErrors = validateRegistrationForm(userData)
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        validationErrors
      })
    }

    // Check if user already exists
    const { data: existingUser } = await supabase.auth.admin.getUserByEmail(userData.email)

    if (existingUser.user) {
      return res.status(409).json({
        success: false,
        error: 'An account with this email address already exists'
      })
    }

    // Create user with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: userData.email,
      password: userData.password,
      email_confirm: false, // Require email confirmation
      user_metadata: {
        full_name: userData.fullName,
        current_job_title: userData.currentJobTitle || null
      }
    })

    if (authError) {
      console.error('Supabase auth error:', authError)

      // Handle specific Supabase errors
      if (authError.message.includes('already registered')) {
        return res.status(409).json({
          success: false,
          error: 'An account with this email address already exists'
        })
      }

      return res.status(500).json({
        success: false,
        error: 'Failed to create account. Please try again.'
      })
    }

    if (!authData.user) {
      return res.status(500).json({
        success: false,
        error: 'Failed to create user account'
      })
    }

    // Create user profile in profiles table
    const { error: profileError } = await supabase
      .from('user_profiles')
      .insert({
        id: authData.user.id,
        email: userData.email,
        full_name: userData.fullName,
        current_job_title: userData.currentJobTitle || null,
        onboarding_completed: false,
        privacy_settings: {
          allow_employer_visibility: true,
          share_assessment_results: true,
          receive_job_recommendations: true,
          marketing_communications: false
        }
      })

    if (profileError) {
      console.error('Profile creation error:', profileError)

      // If profile creation fails, we should still consider registration successful
      // since the auth user was created. The profile can be created later.
      console.warn('User profile creation failed but auth user exists:', authData.user.id)
    }

    // Send email confirmation
    const { error: emailError } = await supabase.auth.admin.generateLink({
      type: 'signup',
      email: userData.email,
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
      }
    })

    if (emailError) {
      console.error('Email confirmation error:', emailError)
      // Don't fail the registration if email sending fails
    }

    return res.status(201).json({
      success: true,
      user: {
        id: authData.user.id,
        email: authData.user.email!,
        emailConfirmed: authData.user.email_confirmed_at !== null
      }
    })

  } catch (error) {
    console.error('Registration error:', error)

    return res.status(500).json({
      success: false,
      error: 'Internal server error. Please try again.'
    })
  }
}