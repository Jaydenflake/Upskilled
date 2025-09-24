import React, { useState, useEffect, useCallback } from 'react'
import { TechnicalAssessmentResults, TechnicalKnowledgeQuestion, TechnicalTestPreferences } from '../../../types/technical'

interface TechnicalKnowledgeTestProps {
  onTestComplete: (results: TechnicalAssessmentResults) => void
  onSkip: () => void
}

const TechnicalKnowledgeTest: React.FC<TechnicalKnowledgeTestProps> = ({
  onTestComplete,
  onSkip
}) => {
  const [currentStep, setCurrentStep] = useState<'intro' | 'test' | 'results'>('intro')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ [questionId: string]: string | number }>({})
  const [timeStarted, setTimeStarted] = useState<Date | null>(null)
  const [questionStartTime, setQuestionStartTime] = useState<Date>(new Date())
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Technical knowledge questions covering manufacturing concepts, safety protocols, and technical mathematics
  const questions: TechnicalKnowledgeQuestion[] = [
    {
      id: 'manufacturing_1',
      category: 'manufacturing_basics',
      question: 'What is the primary purpose of preventive maintenance in manufacturing?',
      type: 'multiple_choice',
      options: [
        'To fix equipment when it breaks down',
        'To prevent equipment failures and extend equipment life',
        'To reduce the number of operators needed',
        'To increase production speed'
      ],
      correctAnswer: 1,
      difficulty: 'basic',
      timeAllowed: 45
    },
    {
      id: 'safety_1',
      category: 'safety_protocols',
      question: 'When working with hazardous chemicals, what is the most important safety document to consult first?',
      type: 'multiple_choice',
      options: [
        'Equipment manual',
        'Safety Data Sheet (SDS)',
        'Production schedule',
        'Quality control checklist'
      ],
      correctAnswer: 1,
      difficulty: 'basic',
      timeAllowed: 30
    },
    {
      id: 'math_1',
      category: 'technical_mathematics',
      question: 'If a machine produces 150 parts per hour and operates for 8 hours per day, how many parts are produced in a 5-day work week?',
      type: 'numeric',
      correctAnswer: 6000,
      difficulty: 'basic',
      timeAllowed: 60
    },
    {
      id: 'manufacturing_2',
      category: 'manufacturing_basics',
      question: 'What does "5S" methodology stand for in manufacturing?',
      type: 'multiple_choice',
      options: [
        'Five Safety protocols',
        'Five Speed improvements',
        'Sort, Set in Order, Shine, Standardize, Sustain',
        'Five Statistical measures'
      ],
      correctAnswer: 2,
      difficulty: 'intermediate',
      timeAllowed: 45
    },
    {
      id: 'safety_2',
      category: 'safety_protocols',
      question: 'What does LOTO stand for in industrial safety?',
      type: 'multiple_choice',
      options: [
        'Lock Out Tag Out',
        'Last Operator Takes Over',
        'Low Output Technical Operations',
        'Line Operations Task Order'
      ],
      correctAnswer: 0,
      difficulty: 'intermediate',
      timeAllowed: 30
    },
    {
      id: 'blueprint_1',
      category: 'blueprint_reading',
      question: 'In a technical drawing, what does a dashed line typically represent?',
      type: 'multiple_choice',
      options: [
        'Visible edges',
        'Hidden edges or features',
        'Center lines',
        'Dimension lines'
      ],
      correctAnswer: 1,
      difficulty: 'intermediate',
      timeAllowed: 45
    },
    {
      id: 'math_2',
      category: 'technical_mathematics',
      question: 'A cylindrical tank has a diameter of 4 feet and a height of 6 feet. What is its volume in cubic feet? (Use π = 3.14)',
      type: 'numeric',
      correctAnswer: 75.36,
      tolerance: 1,
      difficulty: 'intermediate',
      timeAllowed: 90
    },
    {
      id: 'manufacturing_3',
      category: 'manufacturing_basics',
      question: 'What is the primary goal of lean manufacturing?',
      type: 'multiple_choice',
      options: [
        'Reduce workforce size',
        'Increase machine speed',
        'Eliminate waste and improve efficiency',
        'Reduce product quality standards'
      ],
      correctAnswer: 2,
      difficulty: 'intermediate',
      timeAllowed: 45
    },
    {
      id: 'safety_3',
      category: 'safety_protocols',
      question: 'When should you wear safety glasses in a manufacturing environment?',
      type: 'multiple_choice',
      options: [
        'Only when grinding or cutting',
        'Only when chemicals are present',
        'At all times when in the work area',
        'Only when supervisors are present'
      ],
      correctAnswer: 2,
      difficulty: 'basic',
      timeAllowed: 30
    },
    {
      id: 'quality_1',
      category: 'quality_control',
      question: 'What does "Six Sigma" represent in quality management?',
      type: 'multiple_choice',
      options: [
        'Six safety standards',
        'Six manufacturing steps',
        'A statistical measure of process quality (3.4 defects per million)',
        'Six different inspection methods'
      ],
      correctAnswer: 2,
      difficulty: 'advanced',
      timeAllowed: 60
    },
    {
      id: 'math_3',
      category: 'technical_mathematics',
      question: 'If a production line has a 95% efficiency rate and produces 1000 parts per day at 100% efficiency, how many parts are actually produced per day?',
      type: 'numeric',
      correctAnswer: 950,
      difficulty: 'basic',
      timeAllowed: 45
    },
    {
      id: 'blueprint_2',
      category: 'blueprint_reading',
      question: 'What information is typically found in the title block of a technical drawing?',
      type: 'multiple_choice',
      options: [
        'Only the part name',
        'Drawing number, revision, scale, and company information',
        'Only dimensions and tolerances',
        'Only the material specifications'
      ],
      correctAnswer: 1,
      difficulty: 'basic',
      timeAllowed: 45
    }
  ]

  const handleStartTest = useCallback(() => {
    setCurrentStep('test')
    setTimeStarted(new Date())
    setQuestionStartTime(new Date())
  }, [])

  const handleAnswer = useCallback((answer: string | number) => {
    const question = questions[currentQuestion]
    setAnswers(prev => ({
      ...prev,
      [question.id]: answer
    }))
  }, [currentQuestion, questions])

  const handleNextQuestion = useCallback(() => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setQuestionStartTime(new Date())
    } else {
      // Calculate results and complete test
      const results = calculateTestResults()
      setCurrentStep('results')
      onTestComplete(results)
    }
  }, [currentQuestion, questions.length, answers])

  const handlePreviousQuestion = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
      setQuestionStartTime(new Date())
    }
  }, [currentQuestion])

  const calculateTestResults = useCallback((): TechnicalAssessmentResults => {
    const endTime = new Date()
    const totalTime = timeStarted ? endTime.getTime() - timeStarted.getTime() : 0

    const categoryScores: { [key: string]: { correct: number; total: number } } = {}
    let totalCorrect = 0
    let totalQuestions = questions.length

    questions.forEach(question => {
      const userAnswer = answers[question.id]
      let isCorrect = false

      if (question.type === 'multiple_choice') {
        isCorrect = userAnswer === question.correctAnswer
      } else if (question.type === 'numeric') {
        const tolerance = question.tolerance || 0
        const correctValue = question.correctAnswer as number
        const userValue = parseFloat(userAnswer as string)
        isCorrect = Math.abs(userValue - correctValue) <= tolerance
      }

      if (isCorrect) {
        totalCorrect++
      }

      if (!categoryScores[question.category]) {
        categoryScores[question.category] = { correct: 0, total: 0 }
      }
      categoryScores[question.category].total++
      if (isCorrect) {
        categoryScores[question.category].correct++
      }
    })

    const overallScore = (totalCorrect / totalQuestions) * 100

    // Determine knowledge gaps and advanced placements
    const knowledgeGaps: string[] = []
    const advancedPlacements: string[] = []

    Object.entries(categoryScores).forEach(([category, scores]) => {
      const categoryPercentage = (scores.correct / scores.total) * 100
      if (categoryPercentage < 60) {
        knowledgeGaps.push(category)
      } else if (categoryPercentage >= 85) {
        advancedPlacements.push(category)
      }
    })

    return {
      userId: '', // Will be set by parent component
      overallScore,
      categoryScores: Object.fromEntries(
        Object.entries(categoryScores).map(([category, scores]) => [
          category,
          (scores.correct / scores.total) * 100
        ])
      ),
      knowledgeGaps,
      advancedPlacements,
      recommendations: generateRecommendations(overallScore, knowledgeGaps, advancedPlacements),
      totalTimeMinutes: Math.round(totalTime / 60000),
      completedAt: endTime
    }
  }, [answers, questions, timeStarted])

  const generateRecommendations = (
    score: number,
    gaps: string[],
    advanced: string[]
  ): string[] => {
    const recommendations: string[] = []

    if (score >= 85) {
      recommendations.push('Excellent technical foundation! You may be able to skip some introductory modules.')
    } else if (score >= 70) {
      recommendations.push('Good technical knowledge with some areas for development.')
    } else if (score >= 50) {
      recommendations.push('Basic technical understanding with significant learning opportunities.')
    } else {
      recommendations.push('We recommend starting with foundational technical concepts.')
    }

    if (advanced.length > 0) {
      recommendations.push(`Strong performance in: ${advanced.join(', ')}`)
    }

    if (gaps.length > 0) {
      recommendations.push(`Focus areas for improvement: ${gaps.join(', ')}`)
    }

    return recommendations
  }

  const currentQ = questions[currentQuestion]

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading technical assessment...</p>
        </div>
      </div>
    )
  }

  if (currentStep === 'intro') {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Technical Knowledge Assessment
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                This optional assessment will help us understand your existing technical knowledge
                so we can customize your learning path and identify areas where you might skip introductory content.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-3">What You'll Be Tested On</h3>
                <ul className="space-y-2 text-blue-800">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Manufacturing basics and processes
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Safety protocols and procedures
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Technical mathematics
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Blueprint reading basics
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Quality control concepts
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="font-semibold text-green-900 mb-3">Assessment Details</h3>
                <ul className="space-y-2 text-green-800">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    12 questions covering key concepts
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Estimated time: 15-20 minutes
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Questions range from basic to advanced
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Results help customize your learning path
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    You can review and change answers
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
              <div className="flex items-start">
                <span className="text-yellow-600 mr-3 mt-1">ℹ️</span>
                <div className="text-yellow-800">
                  <p className="font-medium mb-1">This assessment is completely optional</p>
                  <p className="text-sm">
                    You can skip this assessment and still access all learning materials. However,
                    taking it may allow you to skip some introductory content you already know and
                    focus on areas where you need the most development.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleStartTest}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Start Assessment
              </button>
              <button
                onClick={onSkip}
                className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Skip Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === 'test') {
    const isAnswered = answers[currentQ.id] !== undefined

    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg">
            {/* Progress Header */}
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-semibold text-gray-900">
                  Technical Knowledge Assessment
                </h1>
                <span className="text-sm text-gray-500">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Content */}
            <div className="p-8">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mb-4">
                  {currentQ.category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
                <h2 className="text-xl font-medium text-gray-900 mb-4">
                  {currentQ.question}
                </h2>
              </div>

              {/* Answer Options */}
              <div className="space-y-3 mb-8">
                {currentQ.type === 'multiple_choice' && currentQ.options?.map((option, index) => (
                  <label
                    key={index}
                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      answers[currentQ.id] === index
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQ.id}`}
                      value={index}
                      checked={answers[currentQ.id] === index}
                      onChange={() => handleAnswer(index)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 mr-4 flex items-center justify-center ${
                      answers[currentQ.id] === index ? 'border-blue-500' : 'border-gray-300'
                    }`}>
                      {answers[currentQ.id] === index && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                    <span className="text-gray-900">{option}</span>
                  </label>
                ))}

                {currentQ.type === 'numeric' && (
                  <div className="max-w-md">
                    <input
                      type="number"
                      step="any"
                      placeholder="Enter your answer"
                      value={answers[currentQ.id] || ''}
                      onChange={(e) => handleAnswer(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="border-t border-gray-200 p-6">
              <div className="flex justify-between items-center">
                <button
                  onClick={handlePreviousQuestion}
                  disabled={currentQuestion === 0}
                  className="flex items-center px-6 py-3 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                  </svg>
                  Previous
                </button>

                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    {isAnswered ? 'Answer recorded' : 'Select an answer to continue'}
                  </p>
                </div>

                <button
                  onClick={handleNextQuestion}
                  disabled={!isAnswered}
                  className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {currentQuestion === questions.length - 1 ? 'Complete Assessment' : 'Next'}
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}

export default TechnicalKnowledgeTest