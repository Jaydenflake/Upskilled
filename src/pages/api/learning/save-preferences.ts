import { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'
import { LearningPreferences } from '../../../types/learning'

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

interface SavePreferencesResponse {
  success: boolean
  id?: string
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SavePreferencesResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed'
    })
  }

  try {
    const preferences: LearningPreferences = req.body

    // Validate required fields
    if (!preferences.styles || !preferences.preferredPace) {
      return res.status(400).json({
        success: false,
        error: 'Invalid learning preferences data'
      })
    }

    // Get user ID from session or create anonymous session
    const userId = preferences.userId || 'anonymous'

    // Save learning preferences to database
    const { data, error } = await supabase
      .from('learning_preferences')
      .insert({
        user_id: userId,
        styles: preferences.styles,
        preferred_pace: preferences.preferredPace,
        time_commitment: preferences.timeCommitment,
        content_preferences: preferences.contentPreferences,
        environment_preferences: preferences.environmentPreferences,
        accessibility: preferences.accessibility,
        motivation: preferences.motivation,
        completed_at: preferences.completedAt?.toISOString() || new Date().toISOString()
      })
      .select('id')
      .single()

    if (error) {
      console.error('Database error saving learning preferences:', error)
      return res.status(500).json({
        success: false,
        error: 'Failed to save learning preferences'
      })
    }

    // Update user profile if user is authenticated
    if (userId !== 'anonymous') {
      const { error: profileError } = await supabase
        .from('user_profiles')
        .update({
          learning_preferences_completed: true,
          preferred_learning_styles: Object.entries(preferences.styles)
            .filter(([_, rating]) => rating >= 4)
            .map(([style, _]) => style),
          preferred_pace: preferences.preferredPace,
          weekly_time_commitment: preferences.timeCommitment.hoursPerWeek,
          last_preferences_update: preferences.completedAt?.toISOString() || new Date().toISOString()
        })
        .eq('id', userId)

      if (profileError) {
        console.error('Error updating user profile:', profileError)
        // Don't fail the request if profile update fails
      }
    }

    return res.status(201).json({
      success: true,
      id: data?.id
    })

  } catch (error) {
    console.error('Learning preferences save error:', error)

    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    })
  }
}