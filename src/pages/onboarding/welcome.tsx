import React, { useState, useEffect } from 'react'
import { NextPage } from 'next'
import { useRouter } from 'next/router'
import WelcomeTutorial from '../../components/features/onboarding/WelcomeTutorial'

const WelcomePage: NextPage = () => {
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  // Ensure component only renders on client side to avoid hydration issues
  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleTutorialComplete = () => {
    // Save tutorial completion to localStorage or user preferences
    localStorage.setItem('tutorialCompleted', 'true')
    localStorage.setItem('tutorialCompletedAt', new Date().toISOString())

    // Redirect to skills assessment
    router.push('/onboarding/skills-assessment')
  }

  const handleSkipTutorial = () => {
    // Log that user skipped tutorial
    localStorage.setItem('tutorialSkipped', 'true')
    localStorage.setItem('tutorialSkippedAt', new Date().toISOString())

    // Still redirect to skills assessment
    router.push('/onboarding/skills-assessment')
  }

  // Show loading state while client-side rendering initializes
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading welcome tutorial...</p>
        </div>
      </div>
    )
  }

  return (
    <WelcomeTutorial
      onTutorialComplete={handleTutorialComplete}
      allowSkip={true}
      onSkip={handleSkipTutorial}
    />
  )
}

export default WelcomePage