/**
 * @jest-environment jsdom
 */
import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SkillsAssessment from '../../../../src/components/features/onboarding/SkillsAssessment'
import { AssessmentResults } from '../../../../src/types/assessment'

// Mock the assessment questions
jest.mock('../../../../src/utils/assessmentQuestions', () => ({
  getAssessmentQuestions: jest.fn(() => [
    {
      id: 'test1',
      type: 'multiple_choice',
      competencyArea: 'mechanical_aptitude',
      question: 'Test question 1?',
      options: ['Option A', 'Option B', 'Option C'],
      correctAnswer: 'Option A',
      weight: 1
    },
    {
      id: 'test2',
      type: 'true_false',
      competencyArea: 'electrical_knowledge',
      question: 'Test question 2?',
      correctAnswer: true,
      weight: 1
    },
    {
      id: 'test3',
      type: 'scale',
      competencyArea: 'computer_literacy',
      question: 'Rate your comfort level?',
      weight: 1
    }
  ])
}))

// Mock the scoring function
jest.mock('../../../../src/utils/assessmentScoring', () => ({
  calculateAssessmentResults: jest.fn(() => ({
    overallScore: 85,
    competencyScores: [],
    totalQuestions: 3,
    answeredQuestions: 3,
    correctAnswers: 2,
    timeSpent: 120,
    completedAt: new Date(),
    strengths: ['Good problem solving'],
    improvementAreas: ['Needs electrical knowledge'],
    recommendedStartingLevel: 'intermediate'
  })),
  formatScoreForDisplay: jest.fn((score: number) => `${score}% - Good`)
}))

const mockOnAssessmentComplete = jest.fn()

describe('SkillsAssessment Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComponent = (props = {}) => {
    return render(
      <SkillsAssessment
        onAssessmentComplete={mockOnAssessmentComplete}
        allowSkip={true}
        totalQuestions={3}
        {...props}
      />
    )
  }

  test('should render the first question', async () => {
    renderComponent()

    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
      expect(screen.getByText('Option A')).toBeInTheDocument()
      expect(screen.getByText('Option B')).toBeInTheDocument()
      expect(screen.getByText('Option C')).toBeInTheDocument()
    })
  })

  test('should show progress information', async () => {
    renderComponent()

    await waitFor(() => {
      expect(screen.getByText('Question 1 of 3')).toBeInTheDocument()
      expect(screen.getByText(/0 answered • 33% complete/)).toBeInTheDocument()
    })
  })

  test('should allow selecting answers for multiple choice questions', async () => {
    const user = userEvent.setup()
    renderComponent()

    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
    })

    const optionA = screen.getByLabelText('Option A')
    await user.click(optionA)

    expect(optionA).toBeChecked()
  })

  test('should disable Next button when no answer is selected', async () => {
    renderComponent()

    await waitFor(() => {
      const nextButton = screen.getByText('Next')
      expect(nextButton).toBeDisabled()
    })
  })

  test('should enable Next button when answer is selected', async () => {
    const user = userEvent.setup()
    renderComponent()

    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
    })

    const optionA = screen.getByLabelText('Option A')
    await user.click(optionA)

    const nextButton = screen.getByText('Next')
    expect(nextButton).not.toBeDisabled()
  })

  test('should navigate to next question', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Answer first question
    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
    })

    const optionA = screen.getByLabelText('Option A')
    await user.click(optionA)

    const nextButton = screen.getByText('Next')
    await user.click(nextButton)

    await waitFor(() => {
      expect(screen.getByText('Test question 2?')).toBeInTheDocument()
      expect(screen.getByText('Question 2 of 3')).toBeInTheDocument()
    })
  })

  test('should handle true/false questions', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to second question (true/false)
    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
    })

    const optionA = screen.getByLabelText('Option A')
    await user.click(optionA)
    await user.click(screen.getByText('Next'))

    await waitFor(() => {
      expect(screen.getByText('Test question 2?')).toBeInTheDocument()
      expect(screen.getByLabelText('True')).toBeInTheDocument()
      expect(screen.getByLabelText('False')).toBeInTheDocument()
    })

    const trueOption = screen.getByLabelText('True')
    await user.click(trueOption)
    expect(trueOption).toBeChecked()
  })

  test('should handle scale questions', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to third question (scale)
    let nextButton = screen.getByText('Next')

    // Answer first question
    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
    })
    await user.click(screen.getByLabelText('Option A'))
    await user.click(nextButton)

    // Answer second question
    await waitFor(() => {
      expect(screen.getByText('Test question 2?')).toBeInTheDocument()
    })
    await user.click(screen.getByLabelText('True'))
    nextButton = screen.getByText('Next')
    await user.click(nextButton)

    // Check third question (scale)
    await waitFor(() => {
      expect(screen.getByText('Rate your comfort level?')).toBeInTheDocument()
      expect(screen.getByRole('slider')).toBeInTheDocument()
    })
  })

  test('should allow navigating back to previous questions', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Answer first question and go to second
    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
    })
    await user.click(screen.getByLabelText('Option A'))
    await user.click(screen.getByText('Next'))

    await waitFor(() => {
      expect(screen.getByText('Test question 2?')).toBeInTheDocument()
    })

    // Go back to first question
    const prevButton = screen.getByText('Previous')
    await user.click(prevButton)

    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
      expect(screen.getByLabelText('Option A')).toBeChecked() // Previous answer should be loaded
    })
  })

  test('should disable Previous button on first question', async () => {
    renderComponent()

    await waitFor(() => {
      const prevButton = screen.getByText('Previous')
      expect(prevButton).toBeDisabled()
    })
  })

  test('should show question navigation dots', async () => {
    renderComponent()

    await waitFor(() => {
      expect(screen.getByLabelText('Go to question 1')).toBeInTheDocument()
      expect(screen.getByLabelText('Go to question 2')).toBeInTheDocument()
      expect(screen.getByLabelText('Go to question 3')).toBeInTheDocument()
    })
  })

  test('should allow jumping to questions via navigation dots', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Answer first question
    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
    })
    await user.click(screen.getByLabelText('Option A'))

    // Jump to question 3
    const question3Dot = screen.getByLabelText('Go to question 3')
    await user.click(question3Dot)

    await waitFor(() => {
      expect(screen.getByText('Rate your comfort level?')).toBeInTheDocument()
      expect(screen.getByText('Question 3 of 3')).toBeInTheDocument()
    })
  })

  test('should show "Complete Assessment" on last question', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to last question
    const question3Dot = screen.getByLabelText('Go to question 3')
    await user.click(question3Dot)

    await waitFor(() => {
      expect(screen.getByText('Complete Assessment')).toBeInTheDocument()
    })
  })

  test('should call onAssessmentComplete when assessment is finished', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Answer all questions
    // Question 1
    await waitFor(() => {
      expect(screen.getByText('Test question 1?')).toBeInTheDocument()
    })
    await user.click(screen.getByLabelText('Option A'))
    await user.click(screen.getByText('Next'))

    // Question 2
    await waitFor(() => {
      expect(screen.getByText('Test question 2?')).toBeInTheDocument()
    })
    await user.click(screen.getByLabelText('True'))
    await user.click(screen.getByText('Next'))

    // Question 3 (scale - has default value)
    await waitFor(() => {
      expect(screen.getByText('Complete Assessment')).toBeInTheDocument()
    })
    const completeButton = screen.getByText('Complete Assessment')
    await user.click(completeButton)

    await waitFor(() => {
      expect(mockOnAssessmentComplete).toHaveBeenCalledWith(
        expect.objectContaining({
          overallScore: 85,
          totalQuestions: 3
        })
      )
    })
  })

  test('should show skip button when allowSkip is true', async () => {
    renderComponent({ allowSkip: true })

    await waitFor(() => {
      expect(screen.getByText('Skip Assessment')).toBeInTheDocument()
    })
  })

  test('should hide skip button when allowSkip is false', async () => {
    renderComponent({ allowSkip: false })

    await waitFor(() => {
      expect(screen.queryByText('Skip Assessment')).not.toBeInTheDocument()
    })
  })

  test('should show confidence slider', async () => {
    renderComponent()

    await waitFor(() => {
      expect(screen.getByText('How confident are you in your answer? (Optional)')).toBeInTheDocument()
      expect(screen.getByText('Not confident')).toBeInTheDocument()
      expect(screen.getByText('Very confident')).toBeInTheDocument()
    })
  })

  test('should show competency area badge', async () => {
    renderComponent()

    await waitFor(() => {
      expect(screen.getByText('mechanical aptitude')).toBeInTheDocument()
    })
  })

  test('should handle timer when timeLimit is set', async () => {
    renderComponent({ timeLimit: 1 }) // 1 minute

    await waitFor(() => {
      expect(screen.getByText('1:00')).toBeInTheDocument()
    })
  })

  test('should be accessible with proper ARIA labels', async () => {
    renderComponent()

    await waitFor(() => {
      // Check radio buttons have proper labels
      expect(screen.getByLabelText('Option A')).toBeInTheDocument()

      // Check navigation buttons have proper labels
      expect(screen.getByLabelText('Go to question 1')).toBeInTheDocument()

      // Check buttons have proper roles
      expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /previous/i })).toBeInTheDocument()
    })
  })
})