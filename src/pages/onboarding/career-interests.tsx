import React, { useState, useEffect } from 'react'
import { NextPage } from 'next'
import { useRouter } from 'next/router'
import CareerExplorer from '../../components/features/onboarding/CareerExplorer'
import { CareerInterest } from '../../types/career'

const CareerInterestsPage: NextPage = () => {
  const [skillsResults, setSkillsResults] = useState<any>(null)
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsClient(true)

    // Load skills assessment results if available
    try {
      const savedResults = localStorage.getItem('skillsAssessmentResults')
      if (savedResults) {
        setSkillsResults(JSON.parse(savedResults))
      }
    } catch (error) {
      console.error('Error loading skills assessment results:', error)
    }
  }, [])

  const handleCareerExplorationComplete = async (interests: CareerInterest) => {
    try {
      // Save career interests to localStorage
      localStorage.setItem('careerInterests', JSON.stringify(interests))
      localStorage.setItem('careerExplorationCompletedAt', new Date().toISOString())

      // In production, save to database
      const response = await fetch('/api/career/save-interests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(interests),
      })

      if (!response.ok) {
        console.error('Failed to save career interests to server')
        // Continue anyway since we have localStorage backup
      }

      // Redirect to next step in onboarding (learning style preferences)
      router.push('/onboarding/learning-preferences')
    } catch (error) {
      console.error('Error handling career exploration completion:', error)
      // Show error message but still redirect to avoid blocking user
      router.push('/onboarding/learning-preferences')
    }
  }

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading career exploration...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <title>Explore Manufacturing Careers - Manufacturing Technician Pathways</title>

      <CareerExplorer
        onSelectionComplete={handleCareerExplorationComplete}
        skillsResults={skillsResults}
        allowExploreAll={true}
      />
    </>
  )
}

export default CareerInterestsPage