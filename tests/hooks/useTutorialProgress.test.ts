/**
 * @jest-environment jsdom
 */
import { renderHook, act } from '@testing-library/react'
import { useTutorialProgress } from '../../src/hooks/useTutorialProgress'

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

describe('useTutorialProgress Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  const defaultOptions = {
    totalSteps: 5,
    autoSave: false, // Disable auto-save for most tests
    storageKey: 'test-tutorial'
  }

  test('should initialize with default progress', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.progress.currentStep).toBe(0)
    expect(result.current.progress.completedSteps).toEqual([])
    expect(result.current.progress.totalSteps).toBe(5)
    expect(result.current.isComplete).toBe(false)
  })

  test('should navigate to next step', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    act(() => {
      result.current.nextStep()
    })

    expect(result.current.currentStepIndex).toBe(1)
    expect(result.current.progress.currentStep).toBe(1)
  })

  test('should navigate to previous step', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    // Go to step 2 first
    act(() => {
      result.current.goToStep(2)
    })

    expect(result.current.currentStepIndex).toBe(2)

    // Then go back
    act(() => {
      result.current.previousStep()
    })

    expect(result.current.currentStepIndex).toBe(1)
  })

  test('should not go to negative step index', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    act(() => {
      result.current.previousStep()
    })

    expect(result.current.currentStepIndex).toBe(0)
  })

  test('should not go beyond total steps', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    // Go to last step
    act(() => {
      result.current.goToStep(4)
    })

    expect(result.current.currentStepIndex).toBe(4)

    // Try to go beyond
    act(() => {
      result.current.nextStep()
    })

    expect(result.current.currentStepIndex).toBe(4) // Should stay at last step
  })

  test('should jump to specific step', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    act(() => {
      result.current.goToStep(3)
    })

    expect(result.current.currentStepIndex).toBe(3)
    expect(result.current.progress.currentStep).toBe(3)
  })

  test('should complete steps', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    act(() => {
      result.current.completeStep('step1')
      result.current.completeStep('step2')
    })

    expect(result.current.progress.completedSteps).toEqual(['step1', 'step2'])
    expect(result.current.isComplete).toBe(false)
  })

  test('should mark tutorial as complete when all steps are completed', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    act(() => {
      result.current.completeStep('step1')
      result.current.completeStep('step2')
      result.current.completeStep('step3')
      result.current.completeStep('step4')
      result.current.completeStep('step5')
    })

    expect(result.current.isComplete).toBe(true)
    expect(result.current.progress.completedAt).toBeInstanceOf(Date)
  })

  test('should not duplicate completed steps', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    act(() => {
      result.current.completeStep('step1')
      result.current.completeStep('step1') // Duplicate
    })

    expect(result.current.progress.completedSteps).toEqual(['step1'])
  })

  test('should reset progress', () => {
    const { result } = renderHook(() => useTutorialProgress(defaultOptions))

    // Set some progress first
    act(() => {
      result.current.goToStep(3)
      result.current.completeStep('step1')
      result.current.completeStep('step2')
    })

    expect(result.current.currentStepIndex).toBe(3)
    expect(result.current.progress.completedSteps).toHaveLength(2)

    // Reset
    act(() => {
      result.current.resetProgress()
    })

    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.progress.completedSteps).toEqual([])
    expect(result.current.progress.currentStep).toBe(0)
  })

  test('should save progress to localStorage when autoSave is enabled', () => {
    const options = { ...defaultOptions, autoSave: true }
    const { result } = renderHook(() => useTutorialProgress(options))

    act(() => {
      result.current.goToStep(2)
    })

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'test-tutorial',
      expect.stringContaining('"currentStep":2')
    )
  })

  test('should load progress from localStorage', () => {
    const savedProgress = {
      currentStep: 2,
      completedSteps: ['step1'],
      totalSteps: 5,
      startedAt: '2023-01-01T00:00:00.000Z'
    }

    localStorageMock.getItem.mockReturnValue(JSON.stringify(savedProgress))

    const { result } = renderHook(() => useTutorialProgress({ ...defaultOptions, autoSave: true }))

    expect(result.current.currentStepIndex).toBe(2)
    expect(result.current.progress.completedSteps).toEqual(['step1'])
  })

  test('should handle invalid localStorage data gracefully', () => {
    localStorageMock.getItem.mockReturnValue('invalid-json')

    const { result } = renderHook(() => useTutorialProgress({ ...defaultOptions, autoSave: true }))

    // Should fall back to default values
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.progress.completedSteps).toEqual([])
  })

  test('should clear localStorage when resetting', () => {
    const options = { ...defaultOptions, autoSave: true }
    const { result } = renderHook(() => useTutorialProgress(options))

    act(() => {
      result.current.resetProgress()
    })

    expect(localStorageMock.removeItem).toHaveBeenCalledWith('test-tutorial')
  })

  test('should use custom storage key', () => {
    const options = { ...defaultOptions, autoSave: true, storageKey: 'custom-key' }
    renderHook(() => useTutorialProgress(options))

    expect(localStorageMock.getItem).toHaveBeenCalledWith('custom-key')
  })
})