import React, { useState, useEffect } from 'react'
import { NextPage } from 'next'
import { useRouter } from 'next/router'
import LearningStyleSelector from '../../components/features/onboarding/LearningStyleSelector'
import { LearningPreferences } from '../../types/learning'

const LearningPreferencesPage: NextPage = () => {
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handlePreferencesComplete = async (preferences: LearningPreferences) => {
    try {
      // Save learning preferences to localStorage
      localStorage.setItem('learningPreferences', JSON.stringify(preferences))
      localStorage.setItem('learningPreferencesCompletedAt', new Date().toISOString())

      // In production, save to database
      const response = await fetch('/api/learning/save-preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      })

      if (!response.ok) {
        console.error('Failed to save learning preferences to server')
        // Continue anyway since we have localStorage backup
      }

      // Redirect to next step in onboarding (technical knowledge assessment or completion)
      router.push('/onboarding/technical-assessment')
    } catch (error) {
      console.error('Error handling learning preferences completion:', error)
      // Show error message but still redirect to avoid blocking user
      router.push('/onboarding/technical-assessment')
    }
  }

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading learning preferences setup...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <title>Learning Preferences - Manufacturing Technician Pathways</title>

      <LearningStyleSelector
        onSelectionComplete={handlePreferencesComplete}
      />
    </>
  )
}

export default LearningPreferencesPage