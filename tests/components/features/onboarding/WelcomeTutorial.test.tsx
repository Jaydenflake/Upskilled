/**
 * @jest-environment jsdom
 */
import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WelcomeTutorial from '../../../../src/components/features/onboarding/WelcomeTutorial'

// Mock the tutorial content to avoid large data in tests
jest.mock('../../../../src/utils/tutorialContent', () => ({
  tutorialSteps: [
    {
      id: 'step1',
      title: 'Welcome Step',
      content: 'Welcome to the tutorial',
      duration: 30
    },
    {
      id: 'step2',
      title: 'Overview Step',
      content: 'This is an overview',
      duration: 45
    },
    {
      id: 'step3',
      title: 'Final Step',
      content: 'Tutorial complete',
      duration: 20
    }
  ],
  platformFeatures: [
    {
      feature: 'Test Feature 1',
      description: 'Test description 1',
      icon: '🎯',
      benefits: ['Benefit 1']
    },
    {
      feature: 'Test Feature 2',
      description: 'Test description 2',
      icon: '🔧',
      benefits: ['Benefit 2']
    }
  ],
  manufacturingCareers: [
    {
      title: 'Test Career 1',
      description: 'Test career description 1',
      averageSalary: '$50,000',
      jobGrowth: '+10%',
      keySkills: ['Skill 1']
    },
    {
      title: 'Test Career 2',
      description: 'Test career description 2',
      averageSalary: '$60,000',
      jobGrowth: '+8%',
      keySkills: ['Skill 2']
    }
  ]
}))

const mockOnTutorialComplete = jest.fn()
const mockOnSkip = jest.fn()

describe('WelcomeTutorial Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComponent = (props = {}) => {
    return render(
      <WelcomeTutorial
        onTutorialComplete={mockOnTutorialComplete}
        allowSkip={true}
        onSkip={mockOnSkip}
        {...props}
      />
    )
  }

  test('should render the first tutorial step', () => {
    renderComponent()

    expect(screen.getByText('Welcome Step')).toBeInTheDocument()
    expect(screen.getByText('Welcome to the tutorial')).toBeInTheDocument()
    expect(screen.getByText('Step 1 of 3')).toBeInTheDocument()
  })

  test('should show skip button when allowSkip is true', () => {
    renderComponent()

    expect(screen.getByText('Skip Tutorial')).toBeInTheDocument()
  })

  test('should hide skip button when allowSkip is false', () => {
    renderComponent({ allowSkip: false })

    expect(screen.queryByText('Skip Tutorial')).not.toBeInTheDocument()
  })

  test('should navigate to next step when Next button is clicked', async () => {
    const user = userEvent.setup()
    renderComponent()

    const nextButton = screen.getByText('Next')
    await user.click(nextButton)

    expect(screen.getByText('Overview Step')).toBeInTheDocument()
    expect(screen.getByText('This is an overview')).toBeInTheDocument()
    expect(screen.getByText('Step 2 of 3')).toBeInTheDocument()
  })

  test('should navigate to previous step when Previous button is clicked', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Go to next step first
    const nextButton = screen.getByText('Next')
    await user.click(nextButton)

    // Then go back
    const prevButton = screen.getByText('Previous')
    await user.click(prevButton)

    expect(screen.getByText('Welcome Step')).toBeInTheDocument()
  })

  test('should disable Previous button on first step', () => {
    renderComponent()

    const prevButton = screen.getByText('Previous')
    expect(prevButton).toBeDisabled()
  })

  test('should show "Start Assessment" on final step', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to final step
    const nextButton = screen.getByText('Next')
    await user.click(nextButton) // Step 2
    await user.click(nextButton) // Step 3

    expect(screen.getByText('Start Assessment')).toBeInTheDocument()
  })

  test('should call onTutorialComplete when completing final step', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to final step
    let nextButton = screen.getByText('Next')
    await user.click(nextButton) // Step 2
    await user.click(nextButton) // Step 3

    // Complete tutorial
    const startButton = screen.getByText('Start Assessment')
    await user.click(startButton)

    expect(mockOnTutorialComplete).toHaveBeenCalledTimes(1)
  })

  test('should call onSkip when skip button is clicked', async () => {
    const user = userEvent.setup()
    renderComponent()

    const skipButton = screen.getByText('Skip Tutorial')
    await user.click(skipButton)

    expect(mockOnSkip).toHaveBeenCalledTimes(1)
  })

  test('should show progress bar with correct percentage', async () => {
    const user = userEvent.setup()
    renderComponent()

    expect(screen.getByText('0% Complete')).toBeInTheDocument()

    // Go to second step
    const nextButton = screen.getByText('Next')
    await user.click(nextButton)

    expect(screen.getByText('33% Complete')).toBeInTheDocument()
  })

  test('should show step navigation dots', () => {
    renderComponent()

    const dots = screen.getAllByLabelText(/Go to step \d+/)
    expect(dots).toHaveLength(3)
  })

  test('should allow navigation via step dots', async () => {
    const user = userEvent.setup()
    renderComponent()

    const stepTwoDot = screen.getByLabelText('Go to step 2: Overview Step')
    await user.click(stepTwoDot)

    expect(screen.getByText('Overview Step')).toBeInTheDocument()
    expect(screen.getByText('Step 2 of 3')).toBeInTheDocument()
  })

  test('should show play/pause controls for steps with duration', () => {
    renderComponent()

    expect(screen.getByText('Play')).toBeInTheDocument()
  })

  test('should toggle play/pause state', async () => {
    const user = userEvent.setup()
    renderComponent()

    const playButton = screen.getByText('Play')
    await user.click(playButton)

    expect(screen.getByText('Pause')).toBeInTheDocument()
  })

  test('should show auto-advance timer when playing', async () => {
    const user = userEvent.setup()
    renderComponent()

    const playButton = screen.getByText('Play')
    await user.click(playButton)

    await waitFor(() => {
      expect(screen.getByText(/Auto-advancing in \d+s/)).toBeInTheDocument()
    })
  })

  test('should be accessible with proper ARIA labels', () => {
    renderComponent()

    const dots = screen.getAllByLabelText(/Go to step \d+/)
    expect(dots).toHaveLength(3)

    const nextButton = screen.getByRole('button', { name: /next/i })
    expect(nextButton).toBeInTheDocument()

    const prevButton = screen.getByRole('button', { name: /previous/i })
    expect(prevButton).toBeInTheDocument()
  })

  test('should handle keyboard navigation', async () => {
    const user = userEvent.setup()
    renderComponent()

    const nextButton = screen.getByText('Next')
    nextButton.focus()

    await user.keyboard('{Enter}')

    expect(screen.getByText('Overview Step')).toBeInTheDocument()
  })
})