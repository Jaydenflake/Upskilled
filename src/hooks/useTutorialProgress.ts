import { useState, useEffect, useCallback } from 'react'
import { TutorialProgress } from '../types/tutorial'

interface UseTutorialProgressOptions {
  totalSteps: number
  autoSave?: boolean
  storageKey?: string
}

interface UseTutorialProgressReturn {
  progress: TutorialProgress
  currentStepIndex: number
  isComplete: boolean
  goToStep: (stepIndex: number) => void
  nextStep: () => void
  previousStep: () => void
  completeStep: (stepId: string) => void
  resetProgress: () => void
  saveProgress: () => void
  loadProgress: () => void
}

export const useTutorialProgress = ({
  totalSteps,
  autoSave = true,
  storageKey = 'tutorialProgress'
}: UseTutorialProgressOptions): UseTutorialProgressReturn => {
  const [progress, setProgress] = useState<TutorialProgress>({
    currentStep: 0,
    completedSteps: [],
    totalSteps,
    startedAt: new Date()
  })

  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  // Load progress from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && autoSave) {
      loadProgress()
    }
  }, [])

  // Auto-save progress when it changes
  useEffect(() => {
    if (autoSave && typeof window !== 'undefined') {
      saveProgress()
    }
  }, [progress, autoSave])

  const saveProgress = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(storageKey, JSON.stringify(progress))
      } catch (error) {
        console.warn('Failed to save tutorial progress to localStorage:', error)
      }
    }
  }, [progress, storageKey])

  const loadProgress = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedProgress = localStorage.getItem(storageKey)
        if (savedProgress) {
          const parsed = JSON.parse(savedProgress)

          // Ensure the progress object has all required fields
          const validProgress: TutorialProgress = {
            currentStep: parsed.currentStep || 0,
            completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
            totalSteps: parsed.totalSteps || totalSteps,
            startedAt: parsed.startedAt ? new Date(parsed.startedAt) : new Date(),
            completedAt: parsed.completedAt ? new Date(parsed.completedAt) : undefined
          }

          setProgress(validProgress)
          setCurrentStepIndex(validProgress.currentStep)
        }
      } catch (error) {
        console.warn('Failed to load tutorial progress from localStorage:', error)
      }
    }
  }, [storageKey, totalSteps])

  const goToStep = useCallback((stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < totalSteps) {
      setCurrentStepIndex(stepIndex)
      setProgress(prev => ({
        ...prev,
        currentStep: stepIndex
      }))
    }
  }, [totalSteps])

  const nextStep = useCallback(() => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < totalSteps) {
      goToStep(nextIndex)
    }
  }, [currentStepIndex, totalSteps, goToStep])

  const previousStep = useCallback(() => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      goToStep(prevIndex)
    }
  }, [currentStepIndex, goToStep])

  const completeStep = useCallback((stepId: string) => {
    setProgress(prev => {
      if (!prev.completedSteps.includes(stepId)) {
        const updatedProgress = {
          ...prev,
          completedSteps: [...prev.completedSteps, stepId]
        }

        // Check if all steps are completed
        if (updatedProgress.completedSteps.length === totalSteps) {
          updatedProgress.completedAt = new Date()
        }

        return updatedProgress
      }
      return prev
    })
  }, [totalSteps])

  const resetProgress = useCallback(() => {
    const initialProgress: TutorialProgress = {
      currentStep: 0,
      completedSteps: [],
      totalSteps,
      startedAt: new Date()
    }

    setProgress(initialProgress)
    setCurrentStepIndex(0)

    // Clear saved progress
    if (typeof window !== 'undefined') {
      localStorage.removeItem(storageKey)
    }
  }, [totalSteps, storageKey])

  const isComplete = progress.completedSteps.length === totalSteps

  return {
    progress,
    currentStepIndex,
    isComplete,
    goToStep,
    nextStep,
    previousStep,
    completeStep,
    resetProgress,
    saveProgress,
    loadProgress
  }
}