import React, { useState, useEffect } from 'react'
import { CareerRole, CareerInterest, CareerPreferences, CareerCategory } from '../../../types/career'
import { manufacturingCareers, getCareerCategories, getRecommendedCareers } from '../../../utils/careerData'

interface CareerExplorerProps {
  onSelectionComplete: (interests: CareerInterest) => void
  skillsResults?: any
  allowExploreAll?: boolean
}

const CareerExplorer: React.FC<CareerExplorerProps> = ({
  onSelectionComplete,
  skillsResults,
  allowExploreAll = true
}) => {
  const [selectedRoles, setSelectedRoles] = useState<string[]>([])
  const [interestedCategories, setInterestedCategories] = useState<CareerCategory[]>([])
  const [preferences, setPreferences] = useState<CareerPreferences>({
    prioritizesSalary: false,
    prioritizesGrowth: false,
    prioritizesWorkLifeBalance: false,
    prioritizesJobSecurity: false,
    willingToTravel: false,
    prefersRemoteWork: false,
    comfortWithPhysicalWork: false,
    interestedInLeadership: false,
    prefersTeamWork: false,
    prefersIndependentWork: false
  })
  const [currentStep, setCurrentStep] = useState<'categories' | 'roles' | 'preferences'>('categories')
  const [selectedCategory, setSelectedCategory] = useState<CareerCategory | null>(null)
  const [exploreAllSelected, setExploreAllSelected] = useState(false)

  const categories = getCareerCategories()
  const recommendedCareers = getRecommendedCareers(skillsResults)

  const handleCategorySelection = (category: CareerCategory) => {
    if (interestedCategories.includes(category)) {
      setInterestedCategories(prev => prev.filter(c => c !== category))
    } else {
      setInterestedCategories(prev => [...prev, category])
    }
  }

  const handleExploreAllToggle = () => {
    if (exploreAllSelected) {
      setExploreAllSelected(false)
      setInterestedCategories([])
    } else {
      setExploreAllSelected(true)
      setInterestedCategories(categories.map(c => c.category))
    }
  }

  const handleRoleSelection = (roleId: string) => {
    if (selectedRoles.includes(roleId)) {
      setSelectedRoles(prev => prev.filter(id => id !== roleId))
    } else {
      setSelectedRoles(prev => [...prev, roleId])
    }
  }

  const handlePreferenceChange = (preference: keyof CareerPreferences) => {
    setPreferences(prev => ({
      ...prev,
      [preference]: !prev[preference]
    }))
  }

  const handleStepComplete = () => {
    if (currentStep === 'categories' && interestedCategories.length > 0) {
      setCurrentStep('roles')
    } else if (currentStep === 'roles' && selectedRoles.length > 0) {
      setCurrentStep('preferences')
    } else if (currentStep === 'preferences') {
      const careerInterest: CareerInterest = {
        selectedRoles,
        interestedCategories,
        preferences,
        explorationComplete: true,
        timestamp: new Date()
      }
      onSelectionComplete(careerInterest)
    }
  }

  const goToPreviousStep = () => {
    if (currentStep === 'preferences') {
      setCurrentStep('roles')
    } else if (currentStep === 'roles') {
      setCurrentStep('categories')
    }
  }

  const getSalaryDisplay = (role: CareerRole): string => {
    const { min, max } = role.salaryRange
    return `$${(min / 1000).toFixed(0)}K - $${(max / 1000).toFixed(0)}K`
  }

  const getJobOutlookColor = (outlook: string): string => {
    switch (outlook) {
      case 'fast_growing': return 'text-green-600 bg-green-50'
      case 'growing': return 'text-blue-600 bg-blue-50'
      case 'stable': return 'text-gray-600 bg-gray-50'
      default: return 'text-red-600 bg-red-50'
    }
  }

  const getDemandLevelColor = (level: string): string => {
    switch (level) {
      case 'very_high': return 'text-green-600 bg-green-50'
      case 'high': return 'text-blue-600 bg-blue-50'
      case 'moderate': return 'text-yellow-600 bg-yellow-50'
      default: return 'text-red-600 bg-red-50'
    }
  }

  const getRolesToShow = (): CareerRole[] => {
    if (selectedCategory) {
      return manufacturingCareers.filter(role => role.category === selectedCategory)
    }
    if (interestedCategories.length > 0) {
      return manufacturingCareers.filter(role => interestedCategories.includes(role.category))
    }
    return manufacturingCareers
  }

  const CareerCard: React.FC<{ role: CareerRole; isSelected: boolean; onSelect: () => void }> = ({
    role,
    isSelected,
    onSelect
  }) => (
    <div
      className={`border rounded-lg p-6 cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'border-blue-500 bg-blue-50 shadow-md'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
      }`}
      onClick={onSelect}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{role.title}</h3>
        <div className="flex items-center">
          {isSelected && (
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
      </div>

      <p className="text-gray-600 mb-4 text-sm">{role.description}</p>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Salary Range</span>
          <span className="font-semibold text-green-600">{getSalaryDisplay(role)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Job Growth</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getJobOutlookColor(role.jobOutlook)}`}>
            {role.jobGrowthRate}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Demand Level</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getDemandLevelColor(role.demandLevel)}`}>
            {role.demandLevel.replace('_', ' ')}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Education</span>
          <span className="text-sm font-medium capitalize">{role.educationLevel.replace('_', ' ')}</span>
        </div>

        <div className="pt-2 border-t border-gray-100">
          <div className="flex flex-wrap gap-2">
            {role.requiredSkills.slice(0, 3).map((skill, index) => (
              <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                {skill}
              </span>
            ))}
            {role.requiredSkills.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded">
                +{role.requiredSkills.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  const renderCategoriesStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore Manufacturing Career Paths</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Manufacturing offers diverse career opportunities. Select the areas that interest you most,
          or choose "Explore All Options" if you'd like to see everything.
        </p>
      </div>

      {skillsResults && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Recommended Based on Your Skills</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {recommendedCareers.map((role) => (
              <div key={role.id} className="bg-white rounded-lg p-4 border border-blue-100">
                <h4 className="font-medium text-gray-900 mb-1">{role.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{getSalaryDisplay(role)}</p>
                <p className="text-xs text-gray-500">{role.description.slice(0, 60)}...</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {allowExploreAll && (
        <div className="flex justify-center">
          <button
            onClick={handleExploreAllToggle}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              exploreAllSelected
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {exploreAllSelected ? '✓ Exploring All Options' : 'Explore All Options'}
          </button>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div
            key={category.category}
            className={`border rounded-lg p-6 cursor-pointer transition-all duration-200 ${
              interestedCategories.includes(category.category) || exploreAllSelected
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => !exploreAllSelected && handleCategorySelection(category.category)}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.label}</h3>
            <p className="text-gray-600 text-sm">{category.description}</p>
            <div className="mt-3">
              <span className="text-xs text-blue-600 font-medium">
                {manufacturingCareers.filter(r => r.category === category.category).length} roles available
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderRolesStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Select Roles That Interest You</h2>
        <p className="text-gray-600">
          Review these manufacturing roles and select the ones that align with your interests and goals.
          You can select multiple roles to explore different pathways.
        </p>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">
          {selectedRoles.length} of {getRolesToShow().length} roles selected
        </div>
        <div className="flex space-x-2">
          {interestedCategories.map((category) => (
            <span
              key={category}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {categories.find(c => c.category === category)?.label}
            </span>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {getRolesToShow().map((role) => (
          <CareerCard
            key={role.id}
            role={role}
            isSelected={selectedRoles.includes(role.id)}
            onSelect={() => handleRoleSelection(role.id)}
          />
        ))}
      </div>
    </div>
  )

  const renderPreferencesStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">What Matters Most to You?</h2>
        <p className="text-gray-600">
          Help us understand your priorities to provide better career recommendations and learning paths.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Career Priorities</h3>
          {[
            { key: 'prioritizesSalary', label: 'High Salary Potential', icon: '💰' },
            { key: 'prioritizesGrowth', label: 'Career Growth Opportunities', icon: '📈' },
            { key: 'prioritizesWorkLifeBalance', label: 'Work-Life Balance', icon: '⚖️' },
            { key: 'prioritizesJobSecurity', label: 'Job Security & Stability', icon: '🛡️' }
          ].map((item) => (
            <label key={item.key} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={preferences[item.key as keyof CareerPreferences] as boolean}
                onChange={() => handlePreferenceChange(item.key as keyof CareerPreferences)}
                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="text-2xl">{item.icon}</span>
              <span className="text-gray-700">{item.label}</span>
            </label>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Work Preferences</h3>
          {[
            { key: 'comfortWithPhysicalWork', label: 'Comfortable with Physical Work', icon: '💪' },
            { key: 'interestedInLeadership', label: 'Interested in Leadership Roles', icon: '👥' },
            { key: 'prefersTeamWork', label: 'Prefers Team Collaboration', icon: '🤝' },
            { key: 'prefersIndependentWork', label: 'Prefers Independent Work', icon: '🎯' }
          ].map((item) => (
            <label key={item.key} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={preferences[item.key as keyof CareerPreferences] as boolean}
                onChange={() => handlePreferenceChange(item.key as keyof CareerPreferences)}
                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="text-2xl">{item.icon}</span>
              <span className="text-gray-700">{item.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )

  const canProceed = () => {
    if (currentStep === 'categories') return interestedCategories.length > 0
    if (currentStep === 'roles') return selectedRoles.length > 0
    return true // Preferences are optional
  }

  const getStepProgress = () => {
    const steps = ['categories', 'roles', 'preferences']
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Career Exploration Progress</span>
            <span>{Math.round(getStepProgress())}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getStepProgress()}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          {currentStep === 'categories' && renderCategoriesStep()}
          {currentStep === 'roles' && renderRolesStep()}
          {currentStep === 'preferences' && renderPreferencesStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={goToPreviousStep}
            disabled={currentStep === 'categories'}
            className="flex items-center px-6 py-3 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <div className="text-center">
            {currentStep === 'categories' && (
              <p className="text-sm text-gray-600">
                Select at least one career area to continue
              </p>
            )}
            {currentStep === 'roles' && (
              <p className="text-sm text-gray-600">
                {selectedRoles.length > 0 ? `${selectedRoles.length} roles selected` : 'Select at least one role'}
              </p>
            )}
          </div>

          <button
            onClick={handleStepComplete}
            disabled={!canProceed()}
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {currentStep === 'preferences' ? (
              <>
                Complete Exploration
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </>
            ) : (
              <>
                Next
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CareerExplorer