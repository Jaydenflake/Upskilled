import React from 'react'
import { AssessmentResults, CompetencyScore } from '../../../types/assessment'
import { formatScoreForDisplay, getSkillLevelDescription, generateLearningRecommendations } from '../../../utils/assessmentScoring'

interface AssessmentResultsProps {
  results: AssessmentResults
  onContinue: () => void
  showDetailedAnalysis?: boolean
}

const AssessmentResults: React.FC<AssessmentResultsProps> = ({
  results,
  onContinue,
  showDetailedAnalysis = true
}) => {
  const recommendations = generateLearningRecommendations(results)

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-200'
    if (score >= 60) return 'text-blue-600 bg-blue-50 border-blue-200'
    if (score >= 40) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    return 'text-red-600 bg-red-50 border-red-200'
  }

  const getProgressBarColor = (score: number): string => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-blue-500'
    if (score >= 40) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const CompetencyCard: React.FC<{ competency: CompetencyScore }> = ({ competency }) => {
    const areaNames = {
      mechanical_aptitude: 'Mechanical Aptitude',
      electrical_knowledge: 'Electrical Knowledge',
      computer_literacy: 'Computer Literacy',
      problem_solving: 'Problem Solving'
    }

    return (
      <div className="bg-white rounded-lg border p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {areaNames[competency.area]}
            </h3>
            <p className="text-sm text-gray-600">
              {competency.answeredQuestions} of {competency.totalQuestions} questions answered
            </p>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getScoreColor(competency.score)}`}>
            {competency.score}%
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-500 ${getProgressBarColor(competency.score)}`}
              style={{ width: `${competency.score}%` }}
            />
          </div>
        </div>

        {/* Strengths and Improvements */}
        {showDetailedAnalysis && (
          <div className="space-y-3">
            {competency.strengths.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-green-700 mb-2">Strengths</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {competency.strengths.slice(0, 2).map((strength, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {competency.improvementAreas.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-orange-700 mb-2">Areas for Growth</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {competency.improvementAreas.slice(0, 2).map((area, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Assessment Complete!</h1>
          <p className="text-lg text-gray-600">
            Here's your personalized skills profile and learning recommendations.
          </p>
        </div>

        {/* Overall Score */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white mb-4">
              <div className="text-center">
                <div className="text-3xl font-bold">{results.overallScore}%</div>
                <div className="text-sm opacity-90">Overall Score</div>
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {formatScoreForDisplay(results.overallScore)}
            </h2>
            <p className="text-gray-600 mb-4">
              {getSkillLevelDescription(results.recommendedStartingLevel)}
            </p>

            {/* Stats */}
            <div className="flex justify-center space-x-8 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{results.answeredQuestions}</div>
                <div className="text-sm text-gray-600">Questions Answered</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{results.correctAnswers}</div>
                <div className="text-sm text-gray-600">Correct Answers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{formatTime(results.timeSpent)}</div>
                <div className="text-sm text-gray-600">Time Spent</div>
              </div>
            </div>
          </div>
        </div>

        {/* Competency Breakdown */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills Breakdown</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {results.competencyScores.map((competency) => (
              <CompetencyCard key={competency.area} competency={competency} />
            ))}
          </div>
        </div>

        {/* Learning Recommendations */}
        {showDetailedAnalysis && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Personalized Recommendations</h2>
            <div className="space-y-4">
              {recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{recommendation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-sm p-6 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Ready for the Next Step?</h2>
          <p className="text-blue-100 mb-6">
            Great job completing your skills assessment! Now let's explore manufacturing career paths
            that align with your strengths and interests.
          </p>
          <button
            onClick={onContinue}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Continue to Career Exploration
          </button>
        </div>
      </div>
    </div>
  )
}

export default AssessmentResults