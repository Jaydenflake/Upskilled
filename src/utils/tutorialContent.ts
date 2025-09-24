import { TutorialStep, FeatureHighlight, ManufacturingCareerPath, TutorialContent } from '../types/tutorial'

export const tutorialSteps: TutorialStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Manufacturing Technician Pathways',
    content: `Welcome! You're about to embark on an exciting journey that will transform your career. Our platform bridges the gap between your current skills and high-demand manufacturing technician roles.

Manufacturing technicians are the backbone of modern industry, working with cutting-edge technology while earning competitive salaries. Let's explore how we'll get you there.`,
    illustration: '/images/tutorial/welcome.svg',
    duration: 30
  },
  {
    id: 'program-overview',
    title: 'How Our Program Works',
    content: `Our structured approach takes you from assessment to employment in four key phases:

1. **Skills Assessment** - We evaluate your current technical abilities
2. **Personalized Learning Path** - Custom training based on your goals
3. **Hands-on Practice** - Real-world simulators and exercises
4. **Job Placement** - Direct connections to manufacturing employers

This isn't just education - it's career transformation with measurable outcomes.`,
    illustration: '/images/tutorial/program-flow.svg',
    duration: 45
  },
  {
    id: 'skills-mapping',
    title: 'Skills Mapping & Learning Paths',
    content: `Your learning journey is completely personalized. Our skills mapping system:

• **Identifies your strengths** - Building on what you already know
• **Highlights growth areas** - Focusing on skills that matter most
• **Creates visual roadmaps** - See your progress toward career goals
• **Tracks certifications** - Industry-recognized credentials that employers value

No two paths are the same because no two people have identical backgrounds and goals.`,
    illustration: '/images/tutorial/skills-map.svg',
    interactiveDemo: true,
    duration: 60
  },
  {
    id: 'simulators',
    title: 'Hands-On Simulator Training',
    content: `Practice makes perfect, especially in manufacturing. Our simulators let you:

• **Program PLCs** - Master industrial control systems safely
• **Troubleshoot equipment** - Learn diagnostic techniques
• **Practice safety protocols** - Build habits that protect you and others
• **Solve real problems** - Scenarios based on actual manufacturing challenges

You'll gain confidence through practice before stepping onto a real factory floor.`,
    illustration: '/images/tutorial/simulator.svg',
    interactiveDemo: true,
    duration: 50
  },
  {
    id: 'job-matching',
    title: 'Job Matching & Career Support',
    content: `We don't just train you - we help you land your dream job:

• **Smart matching** - Find roles that fit your skills and location
• **Employer partnerships** - Direct connections to hiring managers
• **Application tracking** - Manage your job search efficiently
• **Interview preparation** - Practice and feedback to help you succeed

Your success is our success. We're invested in your career transformation.`,
    illustration: '/images/tutorial/job-matching.svg',
    duration: 40
  },
  {
    id: 'next-steps',
    title: 'Ready to Start Your Journey?',
    content: `You now understand how Manufacturing Technician Pathways works. Your next step is our comprehensive onboarding quiz.

This assessment will help us understand:
• Your current technical knowledge
• Your career interests and goals
• Your preferred learning style
• The best starting point for your journey

The quiz takes about 15-20 minutes and is the foundation for your personalized learning path. Are you ready to discover your manufacturing potential?`,
    illustration: '/images/tutorial/next-steps.svg',
    duration: 35
  }
]

export const platformFeatures: FeatureHighlight[] = [
  {
    feature: 'Personalized Learning Paths',
    description: 'Customized training routes based on your skills and career goals',
    icon: '🎯',
    benefits: [
      'Skip content you already know',
      'Focus on high-impact skills',
      'Flexible pacing options',
      'Clear progression milestones'
    ]
  },
  {
    feature: 'Interactive Simulators',
    description: 'Practice real manufacturing scenarios in a safe virtual environment',
    icon: '🔧',
    benefits: [
      'Hands-on learning experience',
      'Risk-free skill development',
      'Immediate feedback',
      'Industry-standard scenarios'
    ]
  },
  {
    feature: 'Industry Certifications',
    description: 'Earn credentials that employers recognize and value',
    icon: '🏆',
    benefits: [
      'Boost your resume',
      'Validate your expertise',
      'Increase earning potential',
      'Stand out to employers'
    ]
  },
  {
    feature: 'Job Placement Support',
    description: 'Direct connections to manufacturing employers seeking skilled technicians',
    icon: '🤝',
    benefits: [
      'Access to exclusive opportunities',
      'Personalized job matching',
      'Interview preparation',
      'Career guidance and support'
    ]
  }
]

export const manufacturingCareers: ManufacturingCareerPath[] = [
  {
    title: 'Automation Technician',
    description: 'Program and maintain automated manufacturing systems',
    averageSalary: '$45,000 - $65,000',
    jobGrowth: '+8% (faster than average)',
    keySkills: ['PLC Programming', 'Robotics', 'HMI Systems', 'Troubleshooting']
  },
  {
    title: 'Quality Control Specialist',
    description: 'Ensure products meet specifications and standards',
    averageSalary: '$40,000 - $58,000',
    jobGrowth: '+6% (steady growth)',
    keySkills: ['Statistical Analysis', 'Measurement Tools', 'Documentation', 'Problem Solving']
  },
  {
    title: 'Maintenance Technician',
    description: 'Keep manufacturing equipment running smoothly',
    averageSalary: '$42,000 - $62,000',
    jobGrowth: '+13% (much faster than average)',
    keySkills: ['Mechanical Systems', 'Electrical Troubleshooting', 'Preventive Maintenance', 'Safety Protocols']
  },
  {
    title: 'Process Improvement Specialist',
    description: 'Optimize manufacturing processes for efficiency and quality',
    averageSalary: '$50,000 - $70,000',
    jobGrowth: '+10% (faster than average)',
    keySkills: ['Lean Manufacturing', 'Data Analysis', 'Project Management', 'Continuous Improvement']
  }
]

export const tutorialContent: TutorialContent = {
  welcomeMessage: "Transform your career with industry-standard manufacturing training",
  programOverview: "From assessment to employment - your personalized journey to manufacturing excellence",
  features: platformFeatures,
  careerPaths: manufacturingCareers,
  nextStepsMessage: "Ready to discover your manufacturing potential? Let's start with your skills assessment."
}