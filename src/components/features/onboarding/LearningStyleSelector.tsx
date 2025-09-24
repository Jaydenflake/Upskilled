import React, { useState, useEffect } from 'react'
import { LearningPreferences, LearningStyleType, LearningPace } from '../../../types/learning'
import { learningStyles, createBlendedLearningPlan, generateLearningRecommendations } from '../../../utils/learningStylesData'

interface LearningStyleSelectorProps {
  onSelectionComplete: (preferences: LearningPreferences) => void
  initialPreferences?: Partial<LearningPreferences>
}

const LearningStyleSelector: React.FC<LearningStyleSelectorProps> = ({
  onSelectionComplete,
  initialPreferences
}) => {
  const [preferences, setPreferences] = useState<LearningPreferences>({
    styles: {
      visual: 3,
      hands_on: 3,
      reading: 3,
      video: 3,
      group_collaboration: 3,
      audio: 3,
      kinesthetic: 3
    },
    preferredPace: 'flexible',
    timeCommitment: {
      hoursPerWeek: 10,
      preferredSchedule: 'flexible',
      consistentTime: false
    },
    contentPreferences: {
      detailLevel: 'moderate',
      practiceFrequency: 'moderate',
      feedbackStyle: 'periodic'
    },
    environmentPreferences: {
      quietSpace: true,
      backgroundMusic: false,
      groupSetting: false,
      mentorSupport: true
    },
    accessibility: {
      needsCaptions: false,
      prefersLargeText: false,
      needsAudioDescription: false,
      requiresKeyboardOnly: false
    },
    motivation: {
      rewardsImportant: false,
      competitionMotivating: false,
      progressTracking: true,
      socialRecognition: false
    }
  })

  const [currentStep, setCurrentStep] = useState<'styles' | 'pace' | 'environment' | 'summary'>('styles')
  const [previewPlan, setPreviewPlan] = useState<any>(null)

  // Initialize with any provided preferences
  useEffect(() => {
    if (initialPreferences) {
      setPreferences(prev => ({
        ...prev,
        ...initialPreferences
      }))
    }
  }, [initialPreferences])

  // Update preview when preferences change
  useEffect(() => {
    if (currentStep === 'summary') {
      const plan = createBlendedLearningPlan(preferences)
      setPreviewPlan(plan)
    }
  }, [preferences, currentStep])

  const handleStyleRatingChange = (styleType: LearningStyleType, rating: number) => {
    setPreferences(prev => ({
      ...prev,
      styles: {
        ...prev.styles,
        [styleType]: rating
      }
    }))
  }

  const handlePaceChange = (pace: LearningPace) => {
    setPreferences(prev => ({
      ...prev,
      preferredPace: pace
    }))
  }

  const handleTimeCommitmentChange = (field: string, value: any) => {
    setPreferences(prev => ({
      ...prev,
      timeCommitment: {
        ...prev.timeCommitment,
        [field]: value
      }
    }))
  }

  const handlePreferenceChange = (category: string, field: string, value: any) => {
    setPreferences(prev => ({
      ...prev,
      [category]: {
        ...(prev[category as keyof LearningPreferences] as any),
        [field]: value
      }
    }))
  }

  const handleStepComplete = () => {
    if (currentStep === 'styles') {
      setCurrentStep('pace')
    } else if (currentStep === 'pace') {
      setCurrentStep('environment')
    } else if (currentStep === 'environment') {
      setCurrentStep('summary')
    } else if (currentStep === 'summary') {
      const finalPreferences = {
        ...preferences,
        completedAt: new Date()
      }
      onSelectionComplete(finalPreferences)
    }
  }

  const goToPreviousStep = () => {
    if (currentStep === 'summary') {
      setCurrentStep('environment')
    } else if (currentStep === 'environment') {
      setCurrentStep('pace')
    } else if (currentStep === 'pace') {
      setCurrentStep('styles')
    }
  }

  const getStepProgress = () => {
    const steps = ['styles', 'pace', 'environment', 'summary']
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100
  }

  const getStepTitle = () => {
    const titles = {
      styles: 'Learning Style Preferences',
      pace: 'Learning Pace & Schedule',
      environment: 'Learning Environment',
      summary: 'Your Personalized Learning Plan'
    }
    return titles[currentStep]
  }

  const getRatingLabel = (rating: number): string => {
    const labels = {
      1: 'Not interested',
      2: 'Slightly interested',
      3: 'Neutral',
      4: 'Interested',
      5: 'Very interested'
    }
    return labels[rating as keyof typeof labels] || 'Neutral'
  }

  const renderStylesStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{getStepTitle()}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Rate each learning style based on how much you enjoy or prefer that type of learning.
          This will help us customize your training experience.
        </p>
      </div>

      <div className="grid gap-6">
        {learningStyles.map((style) => (
          <div key={style.type} className="bg-white border rounded-lg p-6">
            <div className="flex items-start space-x-4">
              <div className="text-4xl">{style.icon}</div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{style.name}</h3>
                <p className="text-gray-600 mb-4">{style.description}</p>

                {/* Rating Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Interest Level</span>
                    <span className="text-sm text-blue-600 font-medium">
                      {getRatingLabel(preferences.styles[style.type])}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={preferences.styles[style.type]}
                      onChange={(e) => handleStyleRatingChange(style.type, parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Not interested</span>
                      <span>Neutral</span>
                      <span>Very interested</span>
                    </div>
                  </div>
                </div>

                {/* Examples */}
                <div className="mt-4">
                  <details className="group">
                    <summary className="cursor-pointer text-sm text-blue-600 hover:text-blue-800 font-medium">
                      View examples and benefits
                    </summary>
                    <div className="mt-3 space-y-3">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-1">Examples:</h4>
                        <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                          {style.examples.slice(0, 3).map((example, index) => (
                            <li key={index}>{example}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-1">Benefits:</h4>
                        <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                          {style.benefits.slice(0, 2).map((benefit, index) => (
                            <li key={index}>{benefit}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </details>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderPaceStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{getStepTitle()}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Tell us about your preferred learning pace and time commitment to create a realistic schedule.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Learning Pace */}
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Pace</h3>
          <div className="space-y-3">
            {[
              { value: 'self_paced', label: 'Self-Paced', desc: 'Learn at your own speed, take time to master concepts' },
              { value: 'structured', label: 'Structured', desc: 'Follow a consistent schedule with regular milestones' },
              { value: 'accelerated', label: 'Accelerated', desc: 'Fast-paced learning with intensive sessions' },
              { value: 'flexible', label: 'Flexible', desc: 'Adapt pace based on topic difficulty and availability' }
            ].map((option) => (
              <label key={option.value} className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="pace"
                  value={option.value}
                  checked={preferences.preferredPace === option.value}
                  onChange={(e) => handlePaceChange(e.target.value as LearningPace)}
                  className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <div>
                  <div className="font-medium text-gray-900">{option.label}</div>
                  <div className="text-sm text-gray-600">{option.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Time Commitment */}
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Time Commitment</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hours per week: {preferences.timeCommitment.hoursPerWeek}
              </label>
              <input
                type="range"
                min="5"
                max="40"
                step="5"
                value={preferences.timeCommitment.hoursPerWeek}
                onChange={(e) => handleTimeCommitmentChange('hoursPerWeek', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>5 hrs</span>
                <span>20 hrs</span>
                <span>40 hrs</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Schedule
              </label>
              <select
                value={preferences.timeCommitment.preferredSchedule}
                onChange={(e) => handleTimeCommitmentChange('preferredSchedule', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="morning">Morning (6 AM - 12 PM)</option>
                <option value="afternoon">Afternoon (12 PM - 6 PM)</option>
                <option value="evening">Evening (6 PM - 10 PM)</option>
                <option value="flexible">Flexible/Variable</option>
              </select>
            </div>

            <div>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.timeCommitment.consistentTime}
                  onChange={(e) => handleTimeCommitmentChange('consistentTime', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">
                  I prefer to study at the same time each day
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Content Preferences */}
      <div className="bg-white border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Preferences</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Detail Level</label>
            <select
              value={preferences.contentPreferences.detailLevel}
              onChange={(e) => handlePreferenceChange('contentPreferences', 'detailLevel', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="overview">High-level overview</option>
              <option value="moderate">Moderate detail</option>
              <option value="comprehensive">Comprehensive depth</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Practice Frequency</label>
            <select
              value={preferences.contentPreferences.practiceFrequency}
              onChange={(e) => handlePreferenceChange('contentPreferences', 'practiceFrequency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="minimal">Minimal practice</option>
              <option value="moderate">Regular practice</option>
              <option value="extensive">Extensive practice</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Feedback Style</label>
            <select
              value={preferences.contentPreferences.feedbackStyle}
              onChange={(e) => handlePreferenceChange('contentPreferences', 'feedbackStyle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="immediate">Immediate feedback</option>
              <option value="periodic">Periodic feedback</option>
              <option value="final_assessment">Final assessment only</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )

  const renderEnvironmentStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{getStepTitle()}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Help us understand your ideal learning environment and any accessibility needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Environment Preferences */}
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Environment Preferences</h3>
          <div className="space-y-3">
            {[
              { key: 'quietSpace', label: 'I prefer a quiet learning space', icon: '🔇' },
              { key: 'backgroundMusic', label: 'Background music helps me focus', icon: '🎵' },
              { key: 'groupSetting', label: 'I enjoy group learning settings', icon: '👥' },
              { key: 'mentorSupport', label: 'I value mentor/instructor support', icon: '🎓' }
            ].map((pref) => (
              <label key={pref.key} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.environmentPreferences[pref.key as keyof typeof preferences.environmentPreferences]}
                  onChange={(e) => handlePreferenceChange('environmentPreferences', pref.key, e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-xl">{pref.icon}</span>
                <span className="text-gray-700">{pref.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Motivation Preferences */}
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Motivation & Recognition</h3>
          <div className="space-y-3">
            {[
              { key: 'rewardsImportant', label: 'Rewards and achievements motivate me', icon: '🏆' },
              { key: 'competitionMotivating', label: 'Friendly competition motivates me', icon: '🏁' },
              { key: 'progressTracking', label: 'Progress tracking keeps me motivated', icon: '📊' },
              { key: 'socialRecognition', label: 'Social recognition is important', icon: '👏' }
            ].map((pref) => (
              <label key={pref.key} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.motivation[pref.key as keyof typeof preferences.motivation]}
                  onChange={(e) => handlePreferenceChange('motivation', pref.key, e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-xl">{pref.icon}</span>
                <span className="text-gray-700">{pref.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Accessibility */}
      <div className="bg-white border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Accessibility Needs</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { key: 'needsCaptions', label: 'I need captions for video content', icon: '💬' },
            { key: 'prefersLargeText', label: 'I prefer larger text size', icon: '🔍' },
            { key: 'needsAudioDescription', label: 'I need audio descriptions for visual content', icon: '🔊' },
            { key: 'requiresKeyboardOnly', label: 'I navigate using keyboard only', icon: '⌨️' }
          ].map((pref) => (
            <label key={pref.key} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={preferences.accessibility[pref.key as keyof typeof preferences.accessibility]}
                onChange={(e) => handlePreferenceChange('accessibility', pref.key, e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="text-xl">{pref.icon}</span>
              <span className="text-gray-700">{pref.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSummaryStep = () => {
    const recommendations = generateLearningRecommendations(preferences)
    const topStyles = recommendations.slice(0, 3)

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{getStepTitle()}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Based on your preferences, here's your personalized learning plan and recommendations.
          </p>
        </div>

        {/* Top Learning Styles */}
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Top Learning Styles</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {topStyles.map((rec, index) => {
              const style = learningStyles.find(s => s.type === rec.style)
              return (
                <div key={rec.style} className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl mb-2">{style?.icon}</div>
                  <h4 className="font-semibold text-gray-900 mb-1">{style?.name}</h4>
                  <div className="text-2xl font-bold text-blue-600 mb-2">{rec.score}%</div>
                  <p className="text-sm text-gray-600">{style?.description.slice(0, 60)}...</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Learning Plan */}
        {previewPlan && (
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Learning Strategy</h3>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Recommended Approach</h4>
                <p className="text-gray-700">{previewPlan.studyStrategy}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Learning Sequence</h4>
                  <ol className="text-sm text-gray-700 list-decimal list-inside space-y-1">
                    {previewPlan.recommendedSequence.map((step: string, index: number) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Time Commitment</h4>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p><strong>Hours per week:</strong> {preferences.timeCommitment.hoursPerWeek}</p>
                    <p><strong>Preferred time:</strong> {preferences.timeCommitment.preferredSchedule}</p>
                    <p><strong>Learning pace:</strong> {preferences.preferredPace}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Study Tips */}
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Personalized Study Tips</h3>
          <div className="grid gap-4">
            {recommendations.slice(0, 2).map((rec) => (
              <div key={rec.style} className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-medium text-gray-900 mb-2">
                  {learningStyles.find(s => s.type === rec.style)?.name} Tips
                </h4>
                <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
                  {rec.studyTips.slice(0, 3).map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Learning Preferences Setup</span>
            <span>{Math.round(getStepProgress())}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getStepProgress()}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="mb-8">
          {currentStep === 'styles' && renderStylesStep()}
          {currentStep === 'pace' && renderPaceStep()}
          {currentStep === 'environment' && renderEnvironmentStep()}
          {currentStep === 'summary' && renderSummaryStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={goToPreviousStep}
            disabled={currentStep === 'styles'}
            className="flex items-center px-6 py-3 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Step {['styles', 'pace', 'environment', 'summary'].indexOf(currentStep) + 1} of 4
            </p>
          </div>

          <button
            onClick={handleStepComplete}
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {currentStep === 'summary' ? (
              <>
                Save Preferences
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </>
            ) : (
              <>
                Next
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default LearningStyleSelector