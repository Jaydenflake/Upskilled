import React, { useState, useEffect, useCallback } from 'react'
import { AssessmentQuestion, AssessmentAnswer, AssessmentResults, AssessmentProgress } from '../../../types/assessment'
import { getAssessmentQuestions } from '../../../utils/assessmentQuestions'
import { calculateAssessmentResults, formatScoreForDisplay } from '../../../utils/assessmentScoring'

interface SkillsAssessmentProps {
  onAssessmentComplete: (results: AssessmentResults) => void
  allowSkip: boolean
  totalQuestions?: number
  timeLimit?: number // in minutes
}

const SkillsAssessment: React.FC<SkillsAssessmentProps> = ({
  onAssessmentComplete,
  allowSkip,
  totalQuestions = 18,
  timeLimit
}) => {
  const [questions] = useState<AssessmentQuestion[]>(() => getAssessmentQuestions(totalQuestions))
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([])
  const [currentAnswer, setCurrentAnswer] = useState<string | number>('')
  const [confidence, setConfidence] = useState<number>(3)
  const [questionStartTime, setQuestionStartTime] = useState<Date>(new Date())
  const [totalTimeSpent, setTotalTimeSpent] = useState<number>(0)
  const [timeRemaining, setTimeRemaining] = useState<number | null>(
    timeLimit ? timeLimit * 60 : null
  )
  const [showHint, setShowHint] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const progress: AssessmentProgress = {
    currentQuestionIndex,
    answeredQuestions: answers,
    startedAt: new Date(Date.now() - totalTimeSpent * 1000),
    timeRemaining: timeRemaining || undefined,
    isComplete: currentQuestionIndex >= questions.length,
    canNavigateBack: true
  }

  // Timer for overall assessment
  useEffect(() => {
    if (timeRemaining !== null && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (timeRemaining === 0) {
      handleSubmitAssessment()
    }
  }, [timeRemaining])

  // Reset current answer when question changes
  useEffect(() => {
    setCurrentAnswer('')
    setConfidence(3)
    setShowHint(false)
    setQuestionStartTime(new Date())
  }, [currentQuestionIndex])

  const calculateTimeSpent = useCallback((): number => {
    const now = new Date()
    return Math.floor((now.getTime() - questionStartTime.getTime()) / 1000)
  }, [questionStartTime])

  const handleAnswerChange = (value: string | number) => {
    setCurrentAnswer(value)
  }

  const handleConfidenceChange = (value: number) => {
    setConfidence(value)
  }

  const saveCurrentAnswer = useCallback(() => {
    if (currentAnswer !== '' && currentQuestion) {
      const timeSpent = calculateTimeSpent()
      const answer: AssessmentAnswer = {
        questionId: currentQuestion.id,
        answer: currentAnswer,
        timeSpent,
        confidence,
        timestamp: new Date()
      }

      setAnswers(prev => {
        const existingIndex = prev.findIndex(a => a.questionId === currentQuestion.id)
        if (existingIndex >= 0) {
          // Update existing answer
          const updated = [...prev]
          updated[existingIndex] = answer
          return updated
        }
        return [...prev, answer]
      })

      setTotalTimeSpent(prev => prev + timeSpent)
    }
  }, [currentAnswer, currentQuestion, confidence, calculateTimeSpent])

  const handleNext = () => {
    saveCurrentAnswer()

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      handleSubmitAssessment()
    }
  }

  const handlePrevious = () => {
    saveCurrentAnswer()

    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)

      // Load previous answer
      const prevAnswer = answers.find(a => a.questionId === questions[currentQuestionIndex - 1].id)
      if (prevAnswer) {
        setCurrentAnswer(Array.isArray(prevAnswer.answer) ? '' : prevAnswer.answer)
        setConfidence(prevAnswer.confidence || 3)
      }
    }
  }

  const handleSkip = () => {
    if (allowSkip) {
      handleSubmitAssessment()
    }
  }

  const handleSubmitAssessment = async () => {
    if (isSubmitting) return

    setIsSubmitting(true)

    try {
      // Save current answer if there is one
      if (currentAnswer !== '') {
        saveCurrentAnswer()
      }

      // Calculate final results
      const results = calculateAssessmentResults(questions, answers)
      onAssessmentComplete(results)
    } catch (error) {
      console.error('Error submitting assessment:', error)
      // Handle error (show notification, etc.)
    } finally {
      setIsSubmitting(false)
    }
  }

  const jumpToQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      saveCurrentAnswer()
      setCurrentQuestionIndex(index)
    }
  }

  const progressPercentage = Math.round(((currentQuestionIndex + 1) / questions.length) * 100)
  const answeredCount = answers.length

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const renderQuestionContent = () => {
    if (!currentQuestion) return null

    switch (currentQuestion.type) {
      case 'multiple_choice':
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option, index) => (
              <label
                key={index}
                className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={currentAnswer === option}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-3 text-gray-900">{option}</span>
              </label>
            ))}
          </div>
        )

      case 'true_false':
        return (
          <div className="space-y-3">
            {['true', 'false'].map((option) => (
              <label
                key={option}
                className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={currentAnswer === option}
                  onChange={(e) => handleAnswerChange(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-3 text-gray-900 capitalize">{option}</span>
              </label>
            ))}
          </div>
        )

      case 'scale':
        return (
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={currentAnswer || 3}
              onChange={(e) => handleAnswerChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="text-center">
              <span className="text-2xl font-semibold text-blue-600">{currentAnswer || 3}</span>
            </div>
          </div>
        )

      default:
        return (
          <textarea
            value={currentAnswer}
            onChange={(e) => handleAnswerChange(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your answer here..."
          />
        )
    }
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading assessment...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm mb-6 p-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Skills Assessment</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              {timeRemaining !== null && (
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.414L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  {formatTime(timeRemaining)}
                </div>
              )}
              {allowSkip && (
                <button
                  onClick={handleSkip}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Skip Assessment
                </button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
              <span>{answeredCount} answered • {progressPercentage}% complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Question Navigation */}
          <div className="flex flex-wrap gap-2">
            {questions.map((_, index) => {
              const isAnswered = answers.some(a => a.questionId === questions[index].id)
              const isCurrent = index === currentQuestionIndex

              return (
                <button
                  key={index}
                  onClick={() => jumpToQuestion(index)}
                  className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                    isCurrent
                      ? 'bg-blue-600 text-white'
                      : isAnswered
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                  aria-label={`Go to question ${index + 1}`}
                >
                  {index + 1}
                </button>
              )
            })}
          </div>
        </div>

        {/* Question Content */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="mb-6">
            <div className="flex items-center mb-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                {currentQuestion.competencyArea.replace('_', ' ')}
              </span>
              {currentQuestion.weight > 1 && (
                <span className="ml-2 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded">
                  {currentQuestion.weight}x weight
                </span>
              )}
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {currentQuestion.question}
            </h2>
          </div>

          {renderQuestionContent()}

          {/* Hint */}
          {currentQuestion.hint && (
            <div className="mt-6">
              <button
                onClick={() => setShowHint(!showHint)}
                className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
              {showHint && (
                <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-md">
                  <p className="text-blue-800 text-sm">{currentQuestion.hint}</p>
                </div>
              )}
            </div>
          )}

          {/* Confidence Level */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              How confident are you in your answer? (Optional)
            </label>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Not confident</span>
              <input
                type="range"
                min="1"
                max="5"
                value={confidence}
                onChange={(e) => handleConfidenceChange(Number(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-sm text-gray-600">Very confident</span>
            </div>
            <div className="text-center mt-2">
              <span className="text-sm font-medium text-gray-900">{confidence}/5</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex items-center px-6 py-3 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <div className="text-sm text-gray-600">
            {answeredCount} of {questions.length} questions answered
          </div>

          <button
            onClick={handleNext}
            disabled={currentAnswer === '' || isSubmitting}
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing...
              </>
            ) : currentQuestionIndex === questions.length - 1 ? (
              <>
                Complete Assessment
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

export default SkillsAssessment