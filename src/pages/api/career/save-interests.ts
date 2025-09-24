import { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'
import { CareerInterest } from '../../../types/career'

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

interface SaveInterestsResponse {
  success: boolean
  id?: string
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SaveInterestsResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed'
    })
  }

  try {
    const interests: CareerInterest = req.body

    // Validate required fields
    if (!interests.selectedRoles || !interests.interestedCategories) {
      return res.status(400).json({
        success: false,
        error: 'Invalid career interests data'
      })
    }

    // Get user ID from session or create anonymous session
    const userId = interests.userId || 'anonymous'

    // Save career interests to database
    const { data, error } = await supabase
      .from('career_interests')
      .insert({
        user_id: userId,
        selected_roles: interests.selectedRoles,
        interested_categories: interests.interestedCategories,
        preferences: interests.preferences,
        exploration_complete: interests.explorationComplete,
        created_at: interests.timestamp.toISOString()
      })
      .select('id')
      .single()

    if (error) {
      console.error('Database error saving career interests:', error)
      return res.status(500).json({
        success: false,
        error: 'Failed to save career interests'
      })
    }

    // Update user profile if user is authenticated
    if (userId !== 'anonymous') {
      const { error: profileError } = await supabase
        .from('user_profiles')
        .update({
          career_exploration_completed: true,
          primary_career_interests: interests.selectedRoles,
          interested_career_categories: interests.interestedCategories,
          last_career_update: interests.timestamp.toISOString()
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
    console.error('Career interests save error:', error)

    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    })
  }
}