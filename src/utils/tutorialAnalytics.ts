import { TutorialProgress } from '../types/tutorial'

interface TutorialAnalytics {
  trackTutorialStart: (userId?: string) => void
  trackStepView: (stepId: string, stepIndex: number, userId?: string) => void
  trackStepComplete: (stepId: string, timeSpent?: number, userId?: string) => void
  trackTutorialComplete: (progress: TutorialProgress, userId?: string) => void
  trackTutorialSkip: (stepId: string, reason?: string, userId?: string) => void
  trackInteraction: (action: string, stepId: string, data?: any, userId?: string) => void
}

// Simple analytics implementation that logs to console in development
// In production, this would send data to your analytics service
const tutorialAnalytics: TutorialAnalytics = {
  trackTutorialStart: (userId) => {
    const event = {
      event: 'tutorial_start',
      timestamp: new Date().toISOString(),
      userId,
      properties: {
        platform: 'web',
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown'
      }
    }

    console.log('Analytics:', event)

    // In production, send to analytics service:
    // analyticsService.track(event)
  },

  trackStepView: (stepId, stepIndex, userId) => {
    const event = {
      event: 'tutorial_step_view',
      timestamp: new Date().toISOString(),
      userId,
      properties: {
        stepId,
        stepIndex,
        stepNumber: stepIndex + 1
      }
    }

    console.log('Analytics:', event)
  },

  trackStepComplete: (stepId, timeSpent, userId) => {
    const event = {
      event: 'tutorial_step_complete',
      timestamp: new Date().toISOString(),
      userId,
      properties: {
        stepId,
        timeSpent: timeSpent || null
      }
    }

    console.log('Analytics:', event)
  },

  trackTutorialComplete: (progress, userId) => {
    const totalTime = progress.completedAt && progress.startedAt
      ? progress.completedAt.getTime() - progress.startedAt.getTime()
      : null

    const event = {
      event: 'tutorial_complete',
      timestamp: new Date().toISOString(),
      userId,
      properties: {
        totalSteps: progress.totalSteps,
        completedSteps: progress.completedSteps.length,
        totalTimeMs: totalTime,
        startedAt: progress.startedAt.toISOString(),
        completedAt: progress.completedAt?.toISOString()
      }
    }

    console.log('Analytics:', event)
  },

  trackTutorialSkip: (stepId, reason, userId) => {
    const event = {
      event: 'tutorial_skip',
      timestamp: new Date().toISOString(),
      userId,
      properties: {
        stepId,
        reason: reason || 'user_initiated'
      }
    }

    console.log('Analytics:', event)
  },

  trackInteraction: (action, stepId, data, userId) => {
    const event = {
      event: 'tutorial_interaction',
      timestamp: new Date().toISOString(),
      userId,
      properties: {
        action,
        stepId,
        data: data || null
      }
    }

    console.log('Analytics:', event)
  }
}

// Utility functions for common analytics scenarios
export const trackFeatureDemo = (featureName: string, stepId: string, userId?: string) => {
  tutorialAnalytics.trackInteraction('feature_demo_view', stepId, { featureName }, userId)
}

export const trackCareerPathView = (careerTitle: string, stepId: string, userId?: string) => {
  tutorialAnalytics.trackInteraction('career_path_view', stepId, { careerTitle }, userId)
}

export const trackPlayPause = (action: 'play' | 'pause', stepId: string, userId?: string) => {
  tutorialAnalytics.trackInteraction('video_control', stepId, { action }, userId)
}

export const trackNavigationClick = (direction: 'next' | 'previous' | 'jump', stepId: string, targetStep?: number, userId?: string) => {
  tutorialAnalytics.trackInteraction('navigation', stepId, { direction, targetStep }, userId)
}

export default tutorialAnalytics