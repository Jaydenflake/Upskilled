import { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'
import { AssessmentResults } from '../../../types/assessment'

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

interface SaveResultsResponse {
  success: boolean
  id?: string
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SaveResultsResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed'
    })
  }

  try {
    const results: AssessmentResults = req.body

    // Validate required fields
    if (!results.overallScore && results.overallScore !== 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid assessment results data'
      })
    }

    // Get user ID from session or create anonymous session
    const userId = results.userId || 'anonymous'

    // Save assessment results to database
    const { data, error } = await supabase
      .from('assessment_results')
      .insert({
        user_id: userId,
        overall_score: results.overallScore,
        competency_scores: results.competencyScores,
        total_questions: results.totalQuestions,
        answered_questions: results.answeredQuestions,
        correct_answers: results.correctAnswers,
        time_spent: results.timeSpent,
        completed_at: results.completedAt.toISOString(),
        strengths: results.strengths,
        improvement_areas: results.improvementAreas,
        recommended_starting_level: results.recommendedStartingLevel,
        assessment_type: 'skills_assessment',
        assessment_version: '1.0'
      })
      .select('id')
      .single()

    if (error) {
      console.error('Database error saving assessment results:', error)
      return res.status(500).json({
        success: false,
        error: 'Failed to save assessment results'
      })
    }

    // Update user profile if user is authenticated
    if (userId !== 'anonymous') {
      const { error: profileError } = await supabase
        .from('user_profiles')
        .update({
          skills_assessment_completed: true,
          skills_assessment_score: results.overallScore,
          recommended_level: results.recommendedStartingLevel,
          last_assessment_date: results.completedAt.toISOString()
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
    console.error('Assessment results save error:', error)

    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    })
  }
}