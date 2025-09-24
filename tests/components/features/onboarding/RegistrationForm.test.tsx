/**
 * @jest-environment jsdom
 */
import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RegistrationForm from '../../../../src/components/features/onboarding/RegistrationForm'
import { UserRegistrationData } from '../../../../src/types/auth'

// Mock the registration function
const mockOnRegistrationComplete = jest.fn()

describe('RegistrationForm Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const renderComponent = (props = {}) => {
    return render(
      <RegistrationForm
        onRegistrationComplete={mockOnRegistrationComplete}
        loading={false}
        {...props}
      />
    )
  }

  test('should render all form fields', () => {
    renderComponent()

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/current job title/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument()
  })

  test('should show validation errors for empty required fields', async () => {
    const user = userEvent.setup()
    renderComponent()

    const submitButton = screen.getByRole('button', { name: /create account/i })
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Full name is required')).toBeInTheDocument()
      expect(screen.getByText('Email is required')).toBeInTheDocument()
      expect(screen.getByText('Password is required')).toBeInTheDocument()
    })

    expect(mockOnRegistrationComplete).not.toHaveBeenCalled()
  })

  test('should show validation error for invalid email', async () => {
    const user = userEvent.setup()
    renderComponent()

    const emailInput = screen.getByLabelText(/email address/i)
    await user.type(emailInput, 'invalid-email')
    await user.tab() // Trigger blur event

    await waitFor(() => {
      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument()
    })
  })

  test('should show password strength indicator', async () => {
    const user = userEvent.setup()
    renderComponent()

    const passwordInput = screen.getByLabelText(/password/i)
    await user.type(passwordInput, 'weakpass')

    await waitFor(() => {
      expect(screen.getByText(/password strength/i)).toBeInTheDocument()
      expect(screen.getByText('weak')).toBeInTheDocument()
    })

    await user.clear(passwordInput)
    await user.type(passwordInput, 'StrongPass123')

    await waitFor(() => {
      expect(screen.getByText('medium')).toBeInTheDocument()
    })
  })

  test('should toggle password visibility', async () => {
    const user = userEvent.setup()
    renderComponent()

    const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement
    const toggleButton = screen.getByRole('button', { name: /show password/i })

    expect(passwordInput.type).toBe('password')

    await user.click(toggleButton)
    expect(passwordInput.type).toBe('text')
    expect(screen.getByRole('button', { name: /hide password/i })).toBeInTheDocument()

    await user.click(toggleButton)
    expect(passwordInput.type).toBe('password')
  })

  test('should submit form with valid data', async () => {
    const user = userEvent.setup()
    mockOnRegistrationComplete.mockResolvedValue(undefined)

    renderComponent()

    const fullNameInput = screen.getByLabelText(/full name/i)
    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const jobTitleInput = screen.getByLabelText(/current job title/i)
    const submitButton = screen.getByRole('button', { name: /create account/i })

    await user.type(fullNameInput, 'John Doe')
    await user.type(emailInput, 'john.doe@example.com')
    await user.type(passwordInput, 'SecurePass123')
    await user.type(jobTitleInput, 'Customer Service Rep')

    await user.click(submitButton)

    await waitFor(() => {
      expect(mockOnRegistrationComplete).toHaveBeenCalledWith({
        fullName: 'John Doe',
        email: 'john.doe@example.com',
        password: 'SecurePass123',
        currentJobTitle: 'Customer Service Rep'
      })
    })
  })

  test('should disable form when loading', () => {
    renderComponent({ loading: true })

    const fullNameInput = screen.getByLabelText(/full name/i)
    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const jobTitleInput = screen.getByLabelText(/current job title/i)
    const submitButton = screen.getByRole('button', { name: /creating account/i })

    expect(fullNameInput).toBeDisabled()
    expect(emailInput).toBeDisabled()
    expect(passwordInput).toBeDisabled()
    expect(jobTitleInput).toBeDisabled()
    expect(submitButton).toBeDisabled()
  })

  test('should clear field errors when user starts typing', async () => {
    const user = userEvent.setup()
    renderComponent()

    // Submit form to trigger validation errors
    const submitButton = screen.getByRole('button', { name: /create account/i })
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument()
    })

    // Start typing in email field
    const emailInput = screen.getByLabelText(/email address/i)
    await user.type(emailInput, 'j')

    await waitFor(() => {
      expect(screen.queryByText('Email is required')).not.toBeInTheDocument()
    })
  })

  test('should have proper accessibility attributes', () => {
    renderComponent()

    const fullNameInput = screen.getByLabelText(/full name/i)
    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)

    expect(fullNameInput).toHaveAttribute('aria-describedby')
    expect(emailInput).toHaveAttribute('aria-describedby')
    expect(passwordInput).toHaveAttribute('aria-describedby')
  })
})