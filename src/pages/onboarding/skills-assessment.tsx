import React, { useState, useEffect } from 'react'
import { NextPage } from 'next'
import { useRouter } from 'next/router'
import SkillsAssessment from '../../components/features/onboarding/SkillsAssessment'
import { AssessmentResults } from '../../types/assessment'

const SkillsAssessmentPage: NextPage = () => {
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleAssessmentComplete = async (results: AssessmentResults) => {
    try {
      // Save results to localStorage for now
      localStorage.setItem('skillsAssessmentResults', JSON.stringify(results))
      localStorage.setItem('skillsAssessmentCompletedAt', new Date().toISOString())

      // In production, save to database
      const response = await fetch('/api/assessment/save-results', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(results),
      })

      if (!response.ok) {
        console.error('Failed to save assessment results to server')
        // Continue anyway since we have localStorage backup
      }

      // Redirect to results page
      router.push('/onboarding/assessment-results')
    } catch (error) {
      console.error('Error handling assessment completion:', error)
      // Show error message but still redirect to avoid blocking user
      router.push('/onboarding/assessment-results')
    }
  }

  const handleSkipAssessment = () => {
    // Log that user skipped assessment
    localStorage.setItem('skillsAssessmentSkipped', 'true')
    localStorage.setItem('skillsAssessmentSkippedAt', new Date().toISOString())

    // Redirect to next step (career interests)
    router.push('/onboarding/career-interests')
  }

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading skills assessment...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Page metadata */}
      <title>Skills Assessment - Manufacturing Technician Pathways</title>

      <SkillsAssessment
        onAssessmentComplete={handleAssessmentComplete}
        allowSkip={true}
        totalQuestions={18}
        timeLimit={30} // 30 minutes
      />
    </>
  )
}

export default SkillsAssessmentPage