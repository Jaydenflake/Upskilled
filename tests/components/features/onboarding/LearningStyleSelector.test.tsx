import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useRouter } from 'next/router'
import LearningStyleSelector from '../../../../src/components/features/onboarding/LearningStyleSelector'
import * as learningUtils from '../../../../src/utils/learningStylesData'

// Mock Next.js router
jest.mock('next/router', () => ({
  useRouter: jest.fn()
}))

// Mock learning utils
jest.mock('../../../../src/utils/learningStylesData', () => ({
  learningStyles: [
    {
      type: 'visual',
      name: 'Visual Learning',
      description: 'Learn best through charts, diagrams, images, and visual representations',
      icon: '👁️',
      examples: ['Schematic diagrams', 'Flowcharts'],
      benefits: ['Quick pattern recognition'],
      idealFor: ['Technical drawings']
    },
    {
      type: 'hands_on',
      name: 'Hands-On Learning',
      description: 'Learn through direct experience, experimentation, and physical practice',
      icon: '🔧',
      examples: ['Equipment operation'],
      benefits: ['Muscle memory development'],
      idealFor: ['Machine operation']
    }
  ],
  createBlendedLearningPlan: jest.fn(),
  generateLearningRecommendations: jest.fn()
}))

describe('LearningStyleSelector', () => {
  const mockPush = jest.fn()
  const mockOnSelectionComplete = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue({
      push: mockPush
    })

    // Mock localStorage
    const localStorageMock = {
      getItem: jest.fn(),
      setItem: jest.fn(),
      removeItem: jest.fn(),
      clear: jest.fn()
    }
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock
    })

    // Mock createBlendedLearningPlan
    ;(learningUtils.createBlendedLearningPlan as jest.Mock).mockReturnValue({
      primaryStyle: 'visual',
      secondaryStyles: ['hands_on'],
      contentMix: { visual: 60, hands_on: 40 },
      recommendedSequence: ['Start with visual overview'],
      studyStrategy: 'Focus on visual materials first'
    })

    // Mock generateLearningRecommendations
    ;(learningUtils.generateLearningRecommendations as jest.Mock).mockReturnValue([
      {
        style: 'visual',
        score: 80,
        reasoning: ['Strong preference for diagrams'],
        contentTypes: ['Diagrams', 'Charts'],
        studyTips: ['Create visual mind maps']
      }
    ])
  })

  it('renders initial step with learning styles', () => {
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    expect(screen.getByText('Discover Your Learning Style')).toBeInTheDocument()
    expect(screen.getByText('Visual Learning')).toBeInTheDocument()
    expect(screen.getByText('Hands-On Learning')).toBeInTheDocument()
    expect(screen.getByText('Learn best through charts, diagrams, images, and visual representations')).toBeInTheDocument()
  })

  it('allows rating learning styles with slider', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Find the first slider (visual learning style)
    const sliders = screen.getAllByRole('slider')
    const visualSlider = sliders[0]

    // Change the slider value
    await user.click(visualSlider)
    fireEvent.change(visualSlider, { target: { value: '4' } })

    expect(visualSlider).toHaveValue('4')
  })

  it('shows rating labels correctly', () => {
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    expect(screen.getByText('Not at all')).toBeInTheDocument()
    expect(screen.getByText('Extremely')).toBeInTheDocument()
  })

  it('navigates to pace step when next is clicked with valid ratings', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Rate at least one style highly
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })

    // Click next button
    const nextButton = screen.getByRole('button', { name: /next/i })
    await user.click(nextButton)

    await waitFor(() => {
      expect(screen.getByText('Learning Pace & Schedule')).toBeInTheDocument()
    })
  })

  it('shows validation error when no styles are rated highly', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Don't rate any styles or rate them low
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '1' } })
    fireEvent.change(sliders[1], { target: { value: '2' } })

    // Try to click next
    const nextButton = screen.getByRole('button', { name: /next/i })
    await user.click(nextButton)

    await waitFor(() => {
      expect(screen.getByText('Please rate at least one learning style as 3 or higher to continue.')).toBeInTheDocument()
    })
  })

  it('allows selecting learning pace options', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Navigate to pace step
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })
    await user.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(() => {
      expect(screen.getByText('Learning Pace & Schedule')).toBeInTheDocument()
    })

    // Select a pace
    const selfPacedOption = screen.getByLabelText('Self-Paced')
    await user.click(selfPacedOption)

    expect(selfPacedOption).toBeChecked()
  })

  it('allows setting hours per week', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Navigate to pace step
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })
    await user.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(() => {
      const hoursSlider = screen.getByRole('slider', { name: /hours per week/i })
      fireEvent.change(hoursSlider, { target: { value: '10' } })
      expect(hoursSlider).toHaveValue('10')
    })
  })

  it('navigates to environment step with valid pace selection', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Navigate through steps
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })
    await user.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(async () => {
      const selfPacedOption = screen.getByLabelText('Self-Paced')
      await user.click(selfPacedOption)

      const nextButton = screen.getByRole('button', { name: /next/i })
      await user.click(nextButton)
    })

    await waitFor(() => {
      expect(screen.getByText('Learning Environment & Motivation')).toBeInTheDocument()
    })
  })

  it('allows selecting environment preferences', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Navigate to environment step
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })
    await user.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(async () => {
      await user.click(screen.getByLabelText('Self-Paced'))
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(async () => {
      const quietSpaceCheckbox = screen.getByLabelText('I prefer a quiet study space')
      await user.click(quietSpaceCheckbox)
      expect(quietSpaceCheckbox).toBeChecked()
    })
  })

  it('shows learning plan summary in final step', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Navigate through all steps
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })
    await user.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(async () => {
      await user.click(screen.getByLabelText('Self-Paced'))
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(async () => {
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(() => {
      expect(screen.getByText('Your Personalized Learning Plan')).toBeInTheDocument()
      expect(screen.getByText('Primary Learning Style: Visual Learning')).toBeInTheDocument()
      expect(screen.getByText('Focus on visual materials first')).toBeInTheDocument()
    })
  })

  it('calls onSelectionComplete when completing the assessment', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Navigate through all steps
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })
    await user.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(async () => {
      await user.click(screen.getByLabelText('Self-Paced'))
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(async () => {
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(async () => {
      const completeButton = screen.getByRole('button', { name: /complete learning assessment/i })
      await user.click(completeButton)
    })

    expect(mockOnSelectionComplete).toHaveBeenCalledWith({
      styles: expect.objectContaining({
        visual: 4
      }),
      preferredPace: 'self_paced',
      timeCommitment: expect.objectContaining({
        hoursPerWeek: expect.any(Number)
      }),
      contentPreferences: expect.any(Object),
      environmentPreferences: expect.any(Object),
      accessibility: expect.any(Object),
      motivation: expect.any(Object),
      completedAt: expect.any(Date)
    })
  })

  it('allows going back to previous steps', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Navigate to second step
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })
    await user.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(() => {
      expect(screen.getByText('Learning Pace & Schedule')).toBeInTheDocument()
    })

    // Click back button
    const backButton = screen.getByRole('button', { name: /back/i })
    await user.click(backButton)

    await waitFor(() => {
      expect(screen.getByText('Discover Your Learning Style')).toBeInTheDocument()
    })
  })

  it('saves progress to localStorage', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })

    // Progress should be saved to localStorage
    expect(localStorage.setItem).toHaveBeenCalledWith(
      'learningPreferencesProgress',
      expect.stringContaining('"visual":4')
    )
  })

  it('loads progress from localStorage on mount', () => {
    const savedProgress = {
      styles: { visual: 4, hands_on: 3 },
      preferredPace: 'structured',
      timeCommitment: { hoursPerWeek: 8 }
    }

    ;(localStorage.getItem as jest.Mock).mockReturnValue(JSON.stringify(savedProgress))

    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    const sliders = screen.getAllByRole('slider')
    expect(sliders[0]).toHaveValue('4')
    expect(sliders[1]).toHaveValue('3')
  })

  it('handles accessibility preferences correctly', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Navigate to environment step
    const sliders = screen.getAllByRole('slider')
    fireEvent.change(sliders[0], { target: { value: '4' } })
    await user.click(screen.getByRole('button', { name: /next/i }))

    await waitFor(async () => {
      await user.click(screen.getByLabelText('Self-Paced'))
      await user.click(screen.getByRole('button', { name: /next/i }))
    })

    await waitFor(async () => {
      const captionsCheckbox = screen.getByLabelText('I need captions for videos')
      await user.click(captionsCheckbox)
      expect(captionsCheckbox).toBeChecked()
    })
  })

  it('displays correct progress indicators', () => {
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Should show step 1 of 4
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument()
  })

  it('validates minimum selections before allowing progression', async () => {
    const user = userEvent.setup()
    render(<LearningStyleSelector onSelectionComplete={mockOnSelectionComplete} />)

    // Try to proceed without rating any styles highly
    const nextButton = screen.getByRole('button', { name: /next/i })
    await user.click(nextButton)

    // Should show validation message and stay on first step
    await waitFor(() => {
      expect(screen.getByText('Please rate at least one learning style as 3 or higher to continue.')).toBeInTheDocument()
      expect(screen.getByText('Step 1 of 4')).toBeInTheDocument()
    })
  })
})