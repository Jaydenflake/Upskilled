import React, { useState, useEffect } from 'react'
import { NextPage } from 'next'
import { useRouter } from 'next/router'
import AssessmentResults from '../../components/features/onboarding/AssessmentResults'
import { AssessmentResults as AssessmentResultsType } from '../../types/assessment'

const AssessmentResultsPage: NextPage = () => {
  const [results, setResults] = useState<AssessmentResultsType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const loadResults = async () => {
      try {
        // Try to load from localStorage first
        const savedResults = localStorage.getItem('skillsAssessmentResults')

        if (savedResults) {
          const parsedResults = JSON.parse(savedResults)
          setResults(parsedResults)
        } else {
          // If no results found, redirect back to assessment
          router.push('/onboarding/skills-assessment')
          return
        }
      } catch (err) {
        console.error('Error loading assessment results:', err)
        setError('Failed to load assessment results. Please retake the assessment.')
      } finally {
        setLoading(false)
      }
    }

    loadResults()
  }, [router])

  const handleContinue = () => {
    // Save that user has completed skills assessment
    localStorage.setItem('skillsAssessmentCompleted', 'true')

    // Redirect to next step in onboarding (career interests)
    router.push('/onboarding/career-interests')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your results...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load Results</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-x-4">
            <button
              onClick={() => router.push('/onboarding/skills-assessment')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Retake Assessment
            </button>
            <button
              onClick={() => router.push('/onboarding/career-interests')}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Skip to Next Step
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-gray-900 mb-4">No Results Found</h1>
          <p className="text-gray-600 mb-6">
            We couldn't find your assessment results. Please take the assessment first.
          </p>
          <button
            onClick={() => router.push('/onboarding/skills-assessment')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Take Skills Assessment
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <title>Your Skills Assessment Results - Manufacturing Technician Pathways</title>

      <AssessmentResults
        results={results}
        onContinue={handleContinue}
        showDetailedAnalysis={true}
      />
    </>
  )
}

export default AssessmentResultsPage