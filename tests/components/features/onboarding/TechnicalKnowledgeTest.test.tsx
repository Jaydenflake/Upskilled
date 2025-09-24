import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TechnicalKnowledgeTest from '../../../../src/components/features/onboarding/TechnicalKnowledgeTest'

describe('TechnicalKnowledgeTest', () => {
  const mockOnTestComplete = jest.fn()
  const mockOnSkip = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders introduction screen by default', () => {
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    expect(screen.getByText('Technical Knowledge Assessment')).toBeInTheDocument()
    expect(screen.getByText(/This optional assessment will help us understand/)).toBeInTheDocument()
    expect(screen.getByText('Start Assessment')).toBeInTheDocument()
    expect(screen.getByText('Skip Assessment')).toBeInTheDocument()
  })

  it('shows assessment details in introduction', () => {
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    expect(screen.getByText('Manufacturing basics and processes')).toBeInTheDocument()
    expect(screen.getByText('Safety protocols and procedures')).toBeInTheDocument()
    expect(screen.getByText('Technical mathematics')).toBeInTheDocument()
    expect(screen.getByText('Blueprint reading basics')).toBeInTheDocument()
    expect(screen.getByText('Quality control concepts')).toBeInTheDocument()

    expect(screen.getByText('12 questions covering key concepts')).toBeInTheDocument()
    expect(screen.getByText('Estimated time: 15-20 minutes')).toBeInTheDocument()
  })

  it('calls onSkip when skip button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    const skipButton = screen.getByText('Skip Assessment')
    await user.click(skipButton)

    expect(mockOnSkip).toHaveBeenCalledTimes(1)
  })

  it('starts test when start button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    const startButton = screen.getByText('Start Assessment')
    await user.click(startButton)

    await waitFor(() => {
      expect(screen.getByText('Question 1 of 12')).toBeInTheDocument()
    })
  })

  it('displays first question after starting test', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    await waitFor(() => {
      // Should show first question about preventive maintenance
      expect(screen.getByText(/What is the primary purpose of preventive maintenance/)).toBeInTheDocument()
      expect(screen.getByText('To prevent equipment failures and extend equipment life')).toBeInTheDocument()
    })
  })

  it('allows selecting multiple choice answers', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    await waitFor(async () => {
      const option = screen.getByText('To prevent equipment failures and extend equipment life')
      await user.click(option)

      // Should be selected (has blue styling)
      const label = option.closest('label')
      expect(label).toHaveClass('border-blue-500', 'bg-blue-50')
    })
  })

  it('enables next button after selecting an answer', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    await waitFor(async () => {
      // Initially next button should be disabled
      const nextButton = screen.getByRole('button', { name: /next/i })
      expect(nextButton).toBeDisabled()

      // Select an answer
      const option = screen.getByText('To prevent equipment failures and extend equipment life')
      await user.click(option)

      // Next button should now be enabled
      expect(nextButton).toBeEnabled()
    })
  })

  it('navigates to next question when next button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    await waitFor(async () => {
      // Answer first question
      const option = screen.getByText('To prevent equipment failures and extend equipment life')
      await user.click(option)

      // Click next
      const nextButton = screen.getByRole('button', { name: /next/i })
      await user.click(nextButton)
    })

    await waitFor(() => {
      expect(screen.getByText('Question 2 of 12')).toBeInTheDocument()
      // Should show second question about safety
      expect(screen.getByText(/When working with hazardous chemicals/)).toBeInTheDocument()
    })
  })

  it('allows going back to previous questions', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    // Answer first question and go to second
    await waitFor(async () => {
      const option = screen.getByText('To prevent equipment failures and extend equipment life')
      await user.click(option)
      const nextButton = screen.getByRole('button', { name: /next/i })
      await user.click(nextButton)
    })

    await waitFor(async () => {
      expect(screen.getByText('Question 2 of 12')).toBeInTheDocument()

      // Click previous button
      const previousButton = screen.getByRole('button', { name: /previous/i })
      await user.click(previousButton)
    })

    await waitFor(() => {
      expect(screen.getByText('Question 1 of 12')).toBeInTheDocument()
    })
  })

  it('handles numeric input questions correctly', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    // Navigate to the math question (question 3)
    await waitFor(async () => {
      // Skip first question
      await user.click(screen.getByText('To prevent equipment failures and extend equipment life'))
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(async () => {
      // Skip second question
      await user.click(screen.getByText('Safety Data Sheet (SDS)'))
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(async () => {
      // Should see math question
      expect(screen.getByText(/If a machine produces 150 parts per hour/)).toBeInTheDocument()

      // Should have numeric input field
      const input = screen.getByRole('spinbutton')
      expect(input).toBeInTheDocument()

      // Enter numeric answer
      await user.clear(input)
      await user.type(input, '6000')

      expect(input).toHaveValue(6000)
    })
  })

  it('shows progress bar correctly', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    await waitFor(() => {
      const progressBar = document.querySelector('.bg-blue-600')
      expect(progressBar).toHaveStyle(`width: ${(1/12) * 100}%`)
    })

    // Go to next question
    await waitFor(async () => {
      await user.click(screen.getByText('To prevent equipment failures and extend equipment life'))
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(() => {
      const progressBar = document.querySelector('.bg-blue-600')
      expect(progressBar).toHaveStyle(`width: ${(2/12) * 100}%`)
    })
  })

  it('shows category labels for questions', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    await waitFor(() => {
      // First question should show Manufacturing Basics category
      expect(screen.getByText('Manufacturing Basics')).toBeInTheDocument()
    })
  })

  it('saves answers when navigating between questions', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    // Answer first question
    await waitFor(async () => {
      const option = screen.getByText('To prevent equipment failures and extend equipment life')
      await user.click(option)
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    // Answer second question
    await waitFor(async () => {
      const option = screen.getByText('Safety Data Sheet (SDS)')
      await user.click(option)
    })

    // Go back to first question
    await waitFor(async () => {
      const previousButton = screen.getByRole('button', { name: /previous/i })
      await user.click(previousButton)
    })

    await waitFor(() => {
      // First question answer should still be selected
      const option = screen.getByText('To prevent equipment failures and extend equipment life')
      const label = option.closest('label')
      expect(label).toHaveClass('border-blue-500', 'bg-blue-50')
    })
  })

  it('completes assessment and calls onTestComplete with results', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    // Answer all 12 questions quickly (just select first option for multiple choice, enter 1 for numeric)
    for (let i = 0; i < 12; i++) {
      await waitFor(async () => {
        const inputs = screen.getAllByRole('radio')
        const numericInput = screen.queryByRole('spinbutton')

        if (numericInput) {
          // Numeric question
          await user.clear(numericInput)
          await user.type(numericInput, '1')
        } else if (inputs.length > 0) {
          // Multiple choice question
          await user.click(inputs[0])
        }

        const nextButton = screen.getByRole('button', { name: i === 11 ? /complete assessment/i : /next/i })
        await user.click(nextButton)
      })
    }

    // Should call onTestComplete with results
    expect(mockOnTestComplete).toHaveBeenCalledTimes(1)
    const results = mockOnTestComplete.mock.calls[0][0]

    expect(results).toHaveProperty('overallScore')
    expect(results).toHaveProperty('categoryScores')
    expect(results).toHaveProperty('knowledgeGaps')
    expect(results).toHaveProperty('advancedPlacements')
    expect(results).toHaveProperty('recommendations')
    expect(results).toHaveProperty('totalTimeMinutes')
    expect(results).toHaveProperty('completedAt')
  })

  it('calculates scores correctly', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    // Answer first question correctly
    await waitFor(async () => {
      const correctOption = screen.getByText('To prevent equipment failures and extend equipment life')
      await user.click(correctOption)
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    // Answer second question correctly
    await waitFor(async () => {
      const correctOption = screen.getByText('Safety Data Sheet (SDS)')
      await user.click(correctOption)
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    // Answer third question (numeric) correctly
    await waitFor(async () => {
      const numericInput = screen.getByRole('spinbutton')
      await user.clear(numericInput)
      await user.type(numericInput, '6000') // Correct answer
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    // Skip through remaining questions with incorrect answers
    for (let i = 3; i < 12; i++) {
      await waitFor(async () => {
        const inputs = screen.getAllByRole('radio')
        const numericInput = screen.queryByRole('spinbutton')

        if (numericInput) {
          await user.clear(numericInput)
          await user.type(numericInput, '999') // Wrong answer
        } else if (inputs.length > 0) {
          // Select wrong answer (index 3, which doesn't exist, so it will select first available)
          await user.click(inputs[Math.min(3, inputs.length - 1)])
        }

        const nextButton = screen.getByRole('button', { name: i === 11 ? /complete assessment/i : /next/i })
        await user.click(nextButton)
      })
    }

    expect(mockOnTestComplete).toHaveBeenCalledTimes(1)
    const results = mockOnTestComplete.mock.calls[0][0]

    // Should have some correct answers
    expect(results.overallScore).toBeGreaterThan(0)
    expect(results.categoryScores).toBeDefined()
  })

  it('provides appropriate recommendations based on score', async () => {
    const user = userEvent.setup()
    render(
      <TechnicalKnowledgeTest
        onTestComplete={mockOnTestComplete}
        onSkip={mockOnSkip}
      />
    )

    await user.click(screen.getByText('Start Assessment'))

    // Answer all questions incorrectly to get low score
    for (let i = 0; i < 12; i++) {
      await waitFor(async () => {
        const inputs = screen.getAllByRole('radio')
        const numericInput = screen.queryByRole('spinbutton')

        if (numericInput) {
          await user.clear(numericInput)
          await user.type(numericInput, '999999') // Very wrong answer
        } else if (inputs.length > 0) {
          // Try to select last option (often wrong)
          await user.click(inputs[inputs.length - 1])
        }

        const nextButton = screen.getByRole('button', { name: i === 11 ? /complete assessment/i : /next/i })
        await user.click(nextButton)
      })
    }

    const results = mockOnTestComplete.mock.calls[0][0]

    // Should have recommendations for low scores
    expect(results.recommendations).toContain(
      expect.stringMatching(/recommend starting with foundational/i)
    )
  })
})