import React, { useState, useEffect, useCallback } from 'react'
import { TutorialStep, TutorialProgress } from '../../../types/tutorial'
import { tutorialSteps, platformFeatures, manufacturingCareers } from '../../../utils/tutorialContent'

interface WelcomeTutorialProps {
  onTutorialComplete: () => void
  allowSkip: boolean
  onSkip?: () => void
}

const WelcomeTutorial: React.FC<WelcomeTutorialProps> = ({
  onTutorialComplete,
  allowSkip,
  onSkip
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [progress, setProgress] = useState<TutorialProgress>({
    currentStep: 0,
    completedSteps: [],
    totalSteps: tutorialSteps.length,
    startedAt: new Date()
  })
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null)

  const currentStep = tutorialSteps[currentStepIndex]

  // Auto-advance timer for steps with duration
  useEffect(() => {
    if (isPlaying && currentStep.duration && timeRemaining === null) {
      setTimeRemaining(currentStep.duration)
    }
  }, [currentStep.duration, isPlaying, timeRemaining])

  useEffect(() => {
    if (isPlaying && timeRemaining && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (isPlaying && timeRemaining === 0) {
      handleNext()
    }
  }, [isPlaying, timeRemaining])

  const handleNext = useCallback(() => {
    const nextIndex = currentStepIndex + 1

    // Mark current step as completed
    const updatedProgress = {
      ...progress,
      completedSteps: [...progress.completedSteps, currentStep.id],
      currentStep: nextIndex
    }

    if (nextIndex < tutorialSteps.length) {
      setCurrentStepIndex(nextIndex)
      setProgress(updatedProgress)
      setTimeRemaining(null)
    } else {
      // Tutorial completed
      const finalProgress = {
        ...updatedProgress,
        completedAt: new Date()
      }
      setProgress(finalProgress)
      onTutorialComplete()
    }
  }, [currentStepIndex, currentStep.id, progress, onTutorialComplete])

  const handlePrevious = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1)
      setProgress(prev => ({
        ...prev,
        currentStep: currentStepIndex - 1
      }))
      setTimeRemaining(null)
      setIsPlaying(false)
    }
  }, [currentStepIndex])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleSkip = () => {
    if (onSkip) {
      onSkip()
    }
  }

  const goToStep = (stepIndex: number) => {
    setCurrentStepIndex(stepIndex)
    setProgress(prev => ({
      ...prev,
      currentStep: stepIndex
    }))
    setTimeRemaining(null)
    setIsPlaying(false)
  }

  const progressPercentage = Math.round((progress.completedSteps.length / progress.totalSteps) * 100)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Header with Progress */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">Manufacturing Technician Pathways</h1>
              <span className="text-sm text-gray-500">
                Welcome Tutorial
              </span>
            </div>
            {allowSkip && (
              <button
                onClick={handleSkip}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Skip Tutorial
              </button>
            )}
          </div>

          {/* Progress Bar */}
          <div className="w-full">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Step {currentStepIndex + 1} of {tutorialSteps.length}</span>
              <span>{progressPercentage}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStepIndex / tutorialSteps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-4">
            {tutorialSteps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => goToStep(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentStepIndex
                    ? 'bg-blue-600 scale-110'
                    : index < currentStepIndex
                    ? 'bg-green-500'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to step ${index + 1}: ${step.title}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="max-w-4xl w-full">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-8 md:p-12">
              {/* Step Title */}
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {currentStep.title}
                </h2>
                {timeRemaining && (
                  <div className="inline-flex items-center text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.414L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    Auto-advancing in {timeRemaining}s
                  </div>
                )}
              </div>

              {/* Illustration Placeholder */}
              {currentStep.illustration && (
                <div className="flex justify-center mb-8">
                  <div className="w-64 h-48 bg-gradient-to-r from-blue-100 to-indigo-200 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🏭</div>
                      <p className="text-sm text-gray-600">Interactive Illustration</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step Content */}
              <div className="prose prose-lg mx-auto text-center max-w-3xl">
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {currentStep.content}
                </div>
              </div>

              {/* Interactive Demos */}
              {currentStep.id === 'skills-mapping' && (
                <div className="mt-8 bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4 text-center">Platform Features Preview</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {platformFeatures.slice(0, 2).map((feature, index) => (
                      <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex items-start space-x-3">
                          <span className="text-2xl">{feature.icon}</span>
                          <div>
                            <h4 className="font-medium text-gray-900">{feature.feature}</h4>
                            <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentStep.id === 'job-matching' && (
                <div className="mt-8 bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4 text-center">Manufacturing Career Paths</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {manufacturingCareers.slice(0, 2).map((career, index) => (
                      <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                        <h4 className="font-medium text-gray-900 mb-2">{career.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{career.description}</p>
                        <div className="flex justify-between text-sm">
                          <span className="text-green-600 font-medium">{career.averageSalary}</span>
                          <span className="text-blue-600">{career.jobGrowth}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={handlePrevious}
              disabled={currentStepIndex === 0}
              className="flex items-center px-6 py-3 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>

            <div className="flex items-center space-x-4">
              {currentStep.duration && (
                <button
                  onClick={handlePlayPause}
                  className="flex items-center px-4 py-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  {isPlaying ? (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Pause
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                      Play
                    </>
                  )}
                </button>
              )}

              <button
                onClick={handleNext}
                className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {currentStepIndex === tutorialSteps.length - 1 ? 'Start Assessment' : 'Next'}
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WelcomeTutorial