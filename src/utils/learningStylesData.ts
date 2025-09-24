import { LearningStyle, LearningStyleType, LearningPreferences, BlendedLearningPlan, LearningStyleRecommendation } from '../types/learning'

export const learningStyles: LearningStyle[] = [
  {
    type: 'visual',
    name: 'Visual Learning',
    description: 'Learn best through charts, diagrams, images, and visual representations',
    icon: '👁️',
    examples: [
      'Schematic diagrams and blueprints',
      'Flowcharts and process maps',
      'Video demonstrations',
      'Infographics and visual guides'
    ],
    benefits: [
      'Quick pattern recognition',
      'Better spatial understanding',
      'Enhanced memory through imagery',
      'Improved comprehension of complex systems'
    ],
    idealFor: [
      'Technical drawings interpretation',
      'Equipment layout understanding',
      'Safety procedure visualization',
      'Process flow comprehension'
    ]
  },
  {
    type: 'hands_on',
    name: 'Hands-On Learning',
    description: 'Learn through direct experience, experimentation, and physical practice',
    icon: '🔧',
    examples: [
      'Equipment operation practice',
      'Laboratory experiments',
      'Assembly and disassembly exercises',
      'Simulator training sessions'
    ],
    benefits: [
      'Muscle memory development',
      'Real-world skill application',
      'Immediate feedback',
      'Confidence through practice'
    ],
    idealFor: [
      'Machine operation training',
      'Maintenance procedures',
      'Quality testing methods',
      'Safety protocol practice'
    ]
  },
  {
    type: 'reading',
    name: 'Reading & Text Learning',
    description: 'Prefer learning through written materials, manuals, and detailed documentation',
    icon: '📚',
    examples: [
      'Technical manuals and guides',
      'Standard operating procedures',
      'Research articles and case studies',
      'Step-by-step written instructions'
    ],
    benefits: [
      'Self-paced learning',
      'Detailed reference materials',
      'Deep theoretical understanding',
      'Easy review and reinforcement'
    ],
    idealFor: [
      'Regulatory compliance learning',
      'Theoretical concept mastery',
      'Standards and specifications',
      'Historical context understanding'
    ]
  },
  {
    type: 'video',
    name: 'Video Learning',
    description: 'Learn effectively through video tutorials, recorded demonstrations, and multimedia content',
    icon: '🎥',
    examples: [
      'Equipment operation videos',
      'Expert demonstration recordings',
      'Animated explanations',
      'Virtual facility tours'
    ],
    benefits: [
      'Visual and auditory combination',
      'Replay capability',
      'Expert technique observation',
      'Standardized instruction quality'
    ],
    idealFor: [
      'Complex procedure demonstrations',
      'Equipment troubleshooting',
      'Best practice examples',
      'Remote learning scenarios'
    ]
  },
  {
    type: 'group_collaboration',
    name: 'Group Learning',
    description: 'Thrive in collaborative environments with peer interaction and team-based learning',
    icon: '👥',
    examples: [
      'Team problem-solving sessions',
      'Peer mentoring programs',
      'Group projects and challenges',
      'Discussion forums and workshops'
    ],
    benefits: [
      'Diverse perspective exposure',
      'Social motivation and accountability',
      'Real-time Q&A opportunities',
      'Network building and support'
    ],
    idealFor: [
      'Leadership development',
      'Team coordination skills',
      'Problem-solving methodologies',
      'Communication skill building'
    ]
  },
  {
    type: 'audio',
    name: 'Audio Learning',
    description: 'Learn well through podcasts, recorded lectures, and auditory instruction',
    icon: '🎧',
    examples: [
      'Industry podcasts and webinars',
      'Recorded expert interviews',
      'Audio-based courses',
      'Verbal instructions and discussions'
    ],
    benefits: [
      'Learning while multitasking',
      'Strong retention through repetition',
      'Expert insight access',
      'Convenient mobile learning'
    ],
    idealFor: [
      'Industry trends and updates',
      'Soft skills development',
      'Leadership principles',
      'Communication techniques'
    ]
  },
  {
    type: 'kinesthetic',
    name: 'Kinesthetic Learning',
    description: 'Learn through movement, physical activity, and embodied experiences',
    icon: '🏃',
    examples: [
      'Physical simulation exercises',
      'Movement-based memory techniques',
      'Active problem-solving sessions',
      'Real equipment interaction'
    ],
    benefits: [
      'Enhanced muscle memory',
      'Improved spatial awareness',
      'Better stress management',
      'Increased engagement and focus'
    ],
    idealFor: [
      'Safety response training',
      'Emergency procedure practice',
      'Physical coordination skills',
      'Stress management techniques'
    ]
  }
]

export const getLearningStyleByType = (type: LearningStyleType): LearningStyle | undefined => {
  return learningStyles.find(style => style.type === type)
}

export const generateLearningRecommendations = (preferences: LearningPreferences): LearningStyleRecommendation[] => {
  const recommendations: LearningStyleRecommendation[] = []

  Object.entries(preferences.styles).forEach(([styleType, rating]) => {
    const style = getLearningStyleByType(styleType as LearningStyleType)
    if (style && rating > 2) { // Only recommend styles rated 3 or higher
      const recommendation: LearningStyleRecommendation = {
        style: styleType as LearningStyleType,
        score: rating * 20, // Convert to 0-100 scale
        reasoning: generateReasoningForStyle(styleType as LearningStyleType, rating),
        contentTypes: getContentTypesForStyle(styleType as LearningStyleType),
        studyTips: getStudyTipsForStyle(styleType as LearningStyleType)
      }
      recommendations.push(recommendation)
    }
  })

  return recommendations.sort((a, b) => b.score - a.score)
}

export const createBlendedLearningPlan = (preferences: LearningPreferences): BlendedLearningPlan => {
  const recommendations = generateLearningRecommendations(preferences)

  if (recommendations.length === 0) {
    // Fallback to balanced approach
    return {
      primaryStyle: 'hands_on',
      secondaryStyles: ['visual', 'video'],
      contentMix: {
        hands_on: 40,
        visual: 30,
        video: 30
      },
      recommendedSequence: [
        'Start with visual overview',
        'Watch demonstration videos',
        'Practice hands-on exercises',
        'Review with written materials'
      ],
      studyStrategy: 'Balanced approach combining multiple learning modalities'
    }
  }

  const primary = recommendations[0].style
  const secondary = recommendations.slice(1, 3).map(r => r.style)

  // Calculate content mix based on ratings
  const totalRating = recommendations.reduce((sum, r) => sum + r.score, 0)
  const contentMix: { [K in LearningStyleType]?: number } = {}

  recommendations.forEach(rec => {
    contentMix[rec.style] = Math.round((rec.score / totalRating) * 100)
  })

  return {
    primaryStyle: primary,
    secondaryStyles: secondary,
    contentMix,
    recommendedSequence: generateLearningSequence(primary, secondary),
    studyStrategy: generateStudyStrategy(primary, secondary, preferences.preferredPace)
  }
}

const generateReasoningForStyle = (style: LearningStyleType, rating: number): string[] => {
  const baseReasons: { [key in LearningStyleType]: string[] } = {
    visual: [
      'Strong preference for diagrams and charts',
      'Better comprehension through visual aids',
      'Enhanced memory with visual associations'
    ],
    hands_on: [
      'Learn best through direct practice',
      'Develop muscle memory effectively',
      'Gain confidence through experience'
    ],
    reading: [
      'Prefer detailed written explanations',
      'Excel with self-paced study',
      'Value comprehensive documentation'
    ],
    video: [
      'Benefit from multimedia presentations',
      'Learn effectively from demonstrations',
      'Appreciate replay functionality'
    ],
    group_collaboration: [
      'Thrive in team environments',
      'Learn from peer interactions',
      'Motivated by social accountability'
    ],
    audio: [
      'Process auditory information well',
      'Enjoy listening to explanations',
      'Learn effectively through discussion'
    ],
    kinesthetic: [
      'Need physical movement to learn',
      'Understand through body involvement',
      'Remember better with activity'
    ]
  }

  const reasons = baseReasons[style] || []

  if (rating >= 4) {
    return [...reasons, 'This is a strong preference that should be prioritized']
  }
  return reasons
}

const getContentTypesForStyle = (style: LearningStyleType): string[] => {
  const contentTypes: { [key in LearningStyleType]: string[] } = {
    visual: ['Diagrams', 'Infographics', 'Charts', 'Animations', 'Visual Guides'],
    hands_on: ['Simulators', 'Lab Exercises', 'Practice Sessions', 'Real Equipment'],
    reading: ['Manuals', 'Articles', 'Step-by-step Guides', 'Reference Materials'],
    video: ['Tutorials', 'Demonstrations', 'Recorded Sessions', 'Animated Explanations'],
    group_collaboration: ['Discussion Forums', 'Team Projects', 'Peer Reviews', 'Group Challenges'],
    audio: ['Podcasts', 'Recorded Lectures', 'Audio Guides', 'Discussion Recordings'],
    kinesthetic: ['Physical Simulations', 'Movement Exercises', 'Active Learning', 'Role-playing']
  }

  return contentTypes[style] || []
}

const getStudyTipsForStyle = (style: LearningStyleType): string[] => {
  const studyTips: { [key in LearningStyleType]: string[] } = {
    visual: [
      'Create visual mind maps of concepts',
      'Use color coding for different topics',
      'Draw diagrams to explain processes',
      'Watch videos before reading text'
    ],
    hands_on: [
      'Practice immediately after learning',
      'Build or disassemble when possible',
      'Use physical models and props',
      'Take frequent breaks for movement'
    ],
    reading: [
      'Take detailed notes while reading',
      'Create written summaries',
      'Use highlighting and annotations',
      'Read at your own pace'
    ],
    video: [
      'Watch videos multiple times',
      'Take notes during viewing',
      'Pause to practice what you see',
      'Use closed captions when available'
    ],
    group_collaboration: [
      'Form study groups with peers',
      'Discuss concepts with others',
      'Teach others what you learn',
      'Participate in online forums'
    ],
    audio: [
      'Listen to content while exercising',
      'Record your own summaries',
      'Discuss topics aloud',
      'Use audio repetition for memorization'
    ],
    kinesthetic: [
      'Walk while studying',
      'Use hand gestures while explaining',
      'Change study locations frequently',
      'Incorporate physical activities'
    ]
  }

  return studyTips[style] || []
}

const generateLearningSequence = (primary: LearningStyleType, secondary: LearningStyleType[]): string[] => {
  const sequences: { [key in LearningStyleType]: string[] } = {
    visual: [
      'Start with visual overview and diagrams',
      'Watch related video demonstrations',
      'Practice with hands-on exercises',
      'Review with written materials'
    ],
    hands_on: [
      'Begin with direct practice',
      'Support with visual guides',
      'Watch expert demonstrations',
      'Reinforce with reading materials'
    ],
    reading: [
      'Read comprehensive materials first',
      'Visualize concepts with diagrams',
      'Watch practical demonstrations',
      'Practice what you\'ve learned'
    ],
    video: [
      'Watch instructional videos first',
      'Follow with hands-on practice',
      'Reference visual aids as needed',
      'Complete with written summaries'
    ],
    group_collaboration: [
      'Discuss concepts with peers',
      'Practice together in groups',
      'Share visual resources',
      'Create collaborative summaries'
    ],
    audio: [
      'Listen to audio content first',
      'Discuss with others',
      'Practice what you heard',
      'Review with visual aids'
    ],
    kinesthetic: [
      'Start with physical activity',
      'Practice movements and techniques',
      'Support with visual guides',
      'Reinforce through repetition'
    ]
  }

  return sequences[primary] || sequences.hands_on
}

const generateStudyStrategy = (primary: LearningStyleType, secondary: LearningStyleType[], pace: string): string => {
  const strategies: { [key in LearningStyleType]: string } = {
    visual: 'Focus on visual materials first, then support with other modalities',
    hands_on: 'Prioritize practical experience with supporting theory',
    reading: 'Build strong theoretical foundation before practical application',
    video: 'Use video-based learning as primary method with practice reinforcement',
    group_collaboration: 'Leverage social learning with individual practice',
    audio: 'Combine auditory learning with practical application',
    kinesthetic: 'Incorporate movement and physical activity throughout learning'
  }

  let baseStrategy = strategies[primary] || strategies.hands_on

  if (secondary.length > 0) {
    baseStrategy += `, complemented by ${secondary.map(s => getLearningStyleByType(s)?.name).join(' and ')}`
  }

  // Add pace-specific recommendations
  switch (pace) {
    case 'accelerated':
      baseStrategy += '. Use intensive, focused study sessions with frequent practice.'
      break
    case 'structured':
      baseStrategy += '. Follow a consistent schedule with regular milestones.'
      break
    case 'self_paced':
      baseStrategy += '. Take time to master each concept before moving forward.'
      break
    default:
      baseStrategy += '. Adapt the pace based on your comfort with each topic.'
  }

  return baseStrategy
}