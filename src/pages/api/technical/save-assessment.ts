import { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'
import { TechnicalAssessmentResults } from '../../../types/technical'

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

interface SaveTechnicalAssessmentResponse {
  success: boolean
  id?: string
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SaveTechnicalAssessmentResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed'
    })
  }

  try {
    const results: TechnicalAssessmentResults = req.body

    // Validate required fields
    if (!results.overallScore === undefined || !results.categoryScores || !results.completedAt) {
      return res.status(400).json({
        success: false,
        error: 'Invalid technical assessment results data'
      })
    }

    // Get user ID from session or create anonymous session
    const userId = results.userId || 'anonymous'

    // Save technical assessment results to database
    const { data, error } = await supabase
      .from('technical_assessments')
      .insert({
        user_id: userId,
        overall_score: results.overallScore,
        category_scores: results.categoryScores,
        knowledge_gaps: results.knowledgeGaps,
        advanced_placements: results.advancedPlacements,
        recommendations: results.recommendations,
        total_time_minutes: results.totalTimeMinutes,
        completed_at: results.completedAt.toISOString()
      })
      .select('id')
      .single()

    if (error) {
      console.error('Database error saving technical assessment:', error)
      return res.status(500).json({
        success: false,
        error: 'Failed to save technical assessment results'
      })
    }

    // Update user profile with technical knowledge completion status
    if (userId !== 'anonymous') {
      const { error: profileError } = await supabase
        .from('user_profiles')
        .update({
          technical_assessment_completed: true,
          technical_overall_score: results.overallScore,
          technical_knowledge_gaps: results.knowledgeGaps,
          technical_advanced_placements: results.advancedPlacements,
          last_technical_assessment: results.completedAt.toISOString()
        })
        .eq('id', userId)

      if (profileError) {
        console.error('Error updating user profile with technical assessment:', profileError)
        // Don't fail the request if profile update fails
      }
    }

    return res.status(201).json({
      success: true,
      id: data?.id
    })

  } catch (error) {
    console.error('Technical assessment save error:', error)

    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    })
  }
}