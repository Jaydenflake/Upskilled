import React, { useState, useEffect } from 'react'
import { NextPage } from 'next'
import { useRouter } from 'next/router'
import TechnicalKnowledgeTest from '../../components/features/onboarding/TechnicalKnowledgeTest'
import { TechnicalAssessmentResults } from '../../types/technical'

const TechnicalKnowledgePage: NextPage = () => {
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleTestComplete = async (results: TechnicalAssessmentResults) => {
    try {
      // Save technical assessment results to localStorage
      localStorage.setItem('technicalAssessmentResults', JSON.stringify(results))
      localStorage.setItem('technicalAssessmentCompletedAt', new Date().toISOString())

      // In production, save to database
      const response = await fetch('/api/technical/save-assessment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(results),
      })

      if (!response.ok) {
        console.error('Failed to save technical assessment results to server')
        // Continue anyway since we have localStorage backup
      }

      // Redirect to next step in onboarding (learning path generation)
      router.push('/onboarding/learning-path')
    } catch (error) {
      console.error('Error handling technical assessment completion:', error)
      // Show error message but still redirect to avoid blocking user
      router.push('/onboarding/learning-path')
    }
  }

  const handleSkipTest = async () => {
    try {
      // Mark as skipped in localStorage
      localStorage.setItem('technicalAssessmentSkipped', 'true')
      localStorage.setItem('technicalAssessmentSkippedAt', new Date().toISOString())

      // Redirect to next step in onboarding (learning path generation)
      router.push('/onboarding/learning-path')
    } catch (error) {
      console.error('Error handling technical assessment skip:', error)
      router.push('/onboarding/learning-path')
    }
  }

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading technical knowledge assessment...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <title>Technical Knowledge Assessment - Manufacturing Technician Pathways</title>

      <TechnicalKnowledgeTest
        onTestComplete={handleTestComplete}
        onSkip={handleSkipTest}
      />
    </>
  )
}

export default TechnicalKnowledgePage