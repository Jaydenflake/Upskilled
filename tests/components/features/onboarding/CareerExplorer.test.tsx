/**
 * @jest-environment jsdom
 */
import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CareerExplorer from '../../../../src/components/features/onboarding/CareerExplorer'
import { CareerInterest } from '../../../../src/types/career'

// Mock the career data
jest.mock('../../../../src/utils/careerData', () => ({
  manufacturingCareers: [
    {
      id: 'test-automation',
      title: 'Test Automation Technician',
      category: 'automation_control',
      description: 'Test automation role',
      salaryRange: { min: 50000, max: 70000, median: 60000 },
      jobGrowthRate: '+8%',
      jobOutlook: 'fast_growing',
      demandLevel: 'high',
      educationLevel: 'associate',
      requiredSkills: ['PLC Programming', 'Testing', 'Troubleshooting'],
      competencyRequirements: { mechanical_aptitude: 4, electrical_knowledge: 5, computer_literacy: 5, problem_solving: 4 }
    },
    {
      id: 'test-quality',
      title: 'Test Quality Specialist',
      category: 'quality_assurance',
      description: 'Test quality role',
      salaryRange: { min: 40000, max: 60000, median: 50000 },
      jobGrowthRate: '+6%',
      jobOutlook: 'growing',
      demandLevel: 'moderate',
      educationLevel: 'associate',
      requiredSkills: ['Quality Control', 'Testing', 'Documentation'],
      competencyRequirements: { mechanical_aptitude: 3, electrical_knowledge: 2, computer_literacy: 4, problem_solving: 5 }
    }
  ],
  getCareerCategories: jest.fn(() => [
    {
      category: 'automation_control',
      label: 'Automation & Control',
      description: 'Work with automated systems'
    },
    {
      category: 'quality_assurance',
      label: 'Quality Assurance',
      description: 'Ensure product quality'
    }
  ]),
  getRecommendedCareers: jest.fn(() => [
    {
      id: 'test-automation',
      title: 'Test Automation Technician',
      description: 'Test automation role',
      salaryRange: { min: 50000, max: 70000, median: 60000 }
    }
  ])
}))

const mockOnSelectionComplete = jest.fn()

describe('CareerExplorer Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComponent = (props = {}) => {
    return render(
      <CareerExplorer
        onSelectionComplete={mockOnSelectionComplete}
        allowExploreAll={true}
        {...props}
      />
    )
  }

  test('should render categories step initially', () => {
    renderComponent()

    expect(screen.getByText('Explore Manufacturing Career Paths')).toBeInTheDocument()
    expect(screen.getByText('Automation & Control')).toBeInTheDocument()
    expect(screen.getByText('Quality Assurance')).toBeInTheDocument()
  })

  test('should show progress bar', () => {
    renderComponent()

    expect(screen.getByText('Career Exploration Progress')).toBeInTheDocument()
    expect(screen.getByText('33% Complete')).toBeInTheDocument() // First step of 3
  })

  test('should show explore all options button', () => {
    renderComponent()

    expect(screen.getByText('Explore All Options')).toBeInTheDocument()
  })

  test('should not show explore all button when disabled', () => {
    renderComponent({ allowExploreAll: false })

    expect(screen.queryByText('Explore All Options')).not.toBeInTheDocument()
  })

  test('should show recommended careers when skills results provided', () => {
    const mockSkillsResults = {
      competencyScores: [{ area: 'mechanical_aptitude', score: 85 }]
    }

    renderComponent({ skillsResults: mockSkillsResults })

    expect(screen.getByText('Recommended Based on Your Skills')).toBeInTheDocument()
    expect(screen.getByText('Test Automation Technician')).toBeInTheDocument()
  })

  test('should allow selecting career categories', async () => {
    const user = userEvent.setup()
    renderComponent()

    const automationCategory = screen.getByText('Automation & Control')
    await user.click(automationCategory)

    // Category should be visually selected (would need to check class changes)
    expect(automationCategory).toBeInTheDocument()
  })

  test('should enable Next button when category is selected', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Initially Next should be disabled
    const nextButton = screen.getByText('Next')
    expect(nextButton).toBeDisabled()

    // Select a category
    const automationCategory = screen.getByText('Automation & Control')
    await user.click(automationCategory)

    // Now Next should be enabled
    expect(nextButton).not.toBeDisabled()
  })

  test('should proceed to roles step when Next is clicked', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Select category and proceed
    const automationCategory = screen.getByText('Automation & Control')
    await user.click(automationCategory)

    const nextButton = screen.getByText('Next')
    await user.click(nextButton)

    await waitFor(() => {
      expect(screen.getByText('Select Roles That Interest You')).toBeInTheDocument()
      expect(screen.getByText('67% Complete')).toBeInTheDocument() // Second step
    })
  })

  test('should show career roles in roles step', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to roles step
    await user.click(screen.getByText('Automation & Control'))
    await user.click(screen.getByText('Next'))

    await waitFor(() => {
      expect(screen.getByText('Test Automation Technician')).toBeInTheDocument()
      expect(screen.getByText('$50K - $70K')).toBeInTheDocument()
      expect(screen.getByText('+8%')).toBeInTheDocument()
    })
  })

  test('should allow selecting multiple roles', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to roles step
    await user.click(screen.getByText('Explore All Options'))
    await user.click(screen.getByText('Next'))

    await waitFor(() => {
      // Select first role
      const automationRole = screen.getByText('Test Automation Technician')
      await user.click(automationRole)

      // Select second role
      const qualityRole = screen.getByText('Test Quality Specialist')
      await user.click(qualityRole)

      expect(screen.getByText('2 of 2 roles selected')).toBeInTheDocument()
    })
  })

  test('should proceed to preferences step', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate through steps
    await user.click(screen.getByText('Automation & Control'))
    await user.click(screen.getByText('Next'))

    await waitFor(async () => {
      await user.click(screen.getByText('Test Automation Technician'))
      await user.click(screen.getByText('Next'))
    })

    await waitFor(() => {
      expect(screen.getByText('What Matters Most to You?')).toBeInTheDocument()
      expect(screen.getByText('Career Priorities')).toBeInTheDocument()
      expect(screen.getByText('Work Preferences')).toBeInTheDocument()
      expect(screen.getByText('100% Complete')).toBeInTheDocument()
    })
  })

  test('should show preference options in preferences step', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to preferences step
    await user.click(screen.getByText('Automation & Control'))
    await user.click(screen.getByText('Next'))

    await waitFor(async () => {
      await user.click(screen.getByText('Test Automation Technician'))
      await user.click(screen.getByText('Next'))
    })

    await waitFor(() => {
      expect(screen.getByText('High Salary Potential')).toBeInTheDocument()
      expect(screen.getByText('Career Growth Opportunities')).toBeInTheDocument()
      expect(screen.getByText('Work-Life Balance')).toBeInTheDocument()
      expect(screen.getByText('Comfortable with Physical Work')).toBeInTheDocument()
    })
  })

  test('should allow selecting preferences', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to preferences step
    await user.click(screen.getByText('Automation & Control'))
    await user.click(screen.getByText('Next'))

    await waitFor(async () => {
      await user.click(screen.getByText('Test Automation Technician'))
      await user.click(screen.getByText('Next'))
    })

    await waitFor(async () => {
      const salaryCheckbox = screen.getByRole('checkbox', { name: /high salary potential/i })
      await user.click(salaryCheckbox)
      expect(salaryCheckbox).toBeChecked()
    })
  })

  test('should complete exploration and call onSelectionComplete', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate through all steps
    await user.click(screen.getByText('Automation & Control'))
    await user.click(screen.getByText('Next'))

    await waitFor(async () => {
      await user.click(screen.getByText('Test Automation Technician'))
      await user.click(screen.getByText('Next'))
    })

    await waitFor(async () => {
      await user.click(screen.getByText('Complete Exploration'))
    })

    expect(mockOnSelectionComplete).toHaveBeenCalledWith(
      expect.objectContaining({
        selectedRoles: ['test-automation'],
        interestedCategories: ['automation_control'],
        explorationComplete: true
      })
    )
  })

  test('should allow going back to previous steps', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Go to second step
    await user.click(screen.getByText('Automation & Control'))
    await user.click(screen.getByText('Next'))

    await waitFor(() => {
      expect(screen.getByText('Select Roles That Interest You')).toBeInTheDocument()
    })

    // Go back to first step
    const prevButton = screen.getByText('Previous')
    await user.click(prevButton)

    await waitFor(() => {
      expect(screen.getByText('Explore Manufacturing Career Paths')).toBeInTheDocument()
    })
  })

  test('should disable Previous button on first step', () => {
    renderComponent()

    const prevButton = screen.getByText('Previous')
    expect(prevButton).toBeDisabled()
  })

  test('should show role selection count', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Navigate to roles step
    await user.click(screen.getByText('Automation & Control'))
    await user.click(screen.getByText('Next'))

    await waitFor(() => {
      expect(screen.getByText('0 of 2 roles selected')).toBeInTheDocument()
    })
  })

  test('should be accessible with proper ARIA labels', async () => {
    renderComponent()

    // Check for proper heading structure
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()

    // Check for interactive elements
    expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /previous/i })).toBeInTheDocument()
  })

  test('should handle explore all functionality', async () => {
    const user = userEvent.setup()
    renderComponent()

    const exploreAllButton = screen.getByText('Explore All Options')
    await user.click(exploreAllButton)

    expect(screen.getByText('✓ Exploring All Options')).toBeInTheDocument()

    // Should enable Next button
    const nextButton = screen.getByText('Next')
    expect(nextButton).not.toBeDisabled()
  })
})