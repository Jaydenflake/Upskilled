import { CareerRole, CareerCategory } from '../types/career'

export const manufacturingCareers: CareerRole[] = [
  {
    id: 'automation-technician',
    title: 'Automation Technician',
    category: 'automation_control',
    description: 'Program and maintain automated manufacturing systems using PLCs, robotics, and control systems.',
    detailedDescription: 'Automation Technicians are responsible for the setup, programming, maintenance, and troubleshooting of automated manufacturing systems. They work with PLCs (Programmable Logic Controllers), HMI (Human Machine Interface) systems, robotics, and various sensors to ensure smooth production operations. This role combines electrical knowledge, computer programming, and mechanical understanding.',

    salaryRange: {
      min: 42000,
      max: 68000,
      median: 55000,
      currency: 'USD'
    },
    jobGrowthRate: '+8%',
    jobOutlook: 'fast_growing',

    requiredSkills: [
      'PLC Programming (Allen-Bradley, Siemens)',
      'HMI Development',
      'Electrical Troubleshooting',
      'Basic Robotics',
      'Industrial Networking',
      'Safety Systems'
    ],
    preferredSkills: [
      'SCADA Systems',
      'Vision Systems',
      'Servo Motor Control',
      'Pneumatics/Hydraulics',
      'Lean Manufacturing',
      'Project Management'
    ],
    competencyRequirements: {
      mechanical_aptitude: 4,
      electrical_knowledge: 5,
      computer_literacy: 5,
      problem_solving: 4
    },

    educationLevel: 'associate',
    requiredCertifications: [],
    recommendedCertifications: [
      'OSHA 30-Hour Safety',
      'Allen-Bradley PLC Certification',
      'Siemens SIMATIC Certification',
      'NIMS Industrial Technology Maintenance'
    ],

    workEnvironment: ['Factory Floor', 'Control Room', 'Laboratory'],
    physicalRequirements: ['Standing', 'Climbing', 'Lifting up to 50 lbs'],
    scheduleTypes: ['Day Shift', 'Rotating Shifts', 'On-call Support'],

    entryLevel: false,
    careerProgression: ['Junior Automation Tech', 'Senior Automation Tech', 'Controls Engineer', 'Automation Manager'],
    relatedRoles: ['Controls Engineer', 'Maintenance Technician', 'Process Engineer'],

    industries: ['Automotive', 'Food Processing', 'Pharmaceuticals', 'Electronics', 'Aerospace'],
    companyTypes: ['Manufacturing Plants', 'Automation Vendors', 'System Integrators'],
    geographicDemand: ['Midwest', 'Southeast', 'Texas', 'California'],

    averageExperience: '2-5 years',
    jobSatisfactionRating: 4.2,
    workLifeBalance: 3.8,
    demandLevel: 'high'
  },

  {
    id: 'quality-control-specialist',
    title: 'Quality Control Specialist',
    category: 'quality_assurance',
    description: 'Ensure products meet specifications and quality standards through testing, inspection, and documentation.',
    detailedDescription: 'Quality Control Specialists are responsible for maintaining product quality through systematic testing, inspection, and documentation processes. They use various measurement tools, perform statistical analysis, conduct audits, and work closely with production teams to identify and resolve quality issues. This role requires attention to detail, analytical thinking, and strong documentation skills.',

    salaryRange: {
      min: 38000,
      max: 58000,
      median: 48000,
      currency: 'USD'
    },
    jobGrowthRate: '+6%',
    jobOutlook: 'growing',

    requiredSkills: [
      'Statistical Process Control (SPC)',
      'Measurement Tools (Calipers, Micrometers)',
      'Quality Management Systems',
      'Documentation',
      'Data Analysis',
      'ISO Standards'
    ],
    preferredSkills: [
      'Six Sigma',
      'Lean Manufacturing',
      'Root Cause Analysis',
      'Supplier Quality',
      'Audit Skills',
      'Laboratory Testing'
    ],
    competencyRequirements: {
      mechanical_aptitude: 3,
      electrical_knowledge: 2,
      computer_literacy: 4,
      problem_solving: 5
    },

    educationLevel: 'associate',
    requiredCertifications: [],
    recommendedCertifications: [
      'ASQ Certified Quality Inspector (CQI)',
      'Six Sigma Green Belt',
      'ISO 9001 Lead Auditor',
      'APICS Supply Chain Certification'
    ],

    workEnvironment: ['Quality Lab', 'Production Floor', 'Office'],
    physicalRequirements: ['Standing', 'Detailed Visual Work', 'Lifting up to 25 lbs'],
    scheduleTypes: ['Day Shift', 'Some Weekend Work', 'Flexible Hours'],

    entryLevel: true,
    careerProgression: ['Quality Inspector', 'Quality Specialist', 'Quality Engineer', 'Quality Manager'],
    relatedRoles: ['Process Engineer', 'Manufacturing Engineer', 'Compliance Specialist'],

    industries: ['Automotive', 'Aerospace', 'Medical Devices', 'Food & Beverage', 'Electronics'],
    companyTypes: ['Manufacturing Companies', 'Testing Laboratories', 'Consulting Firms'],
    geographicDemand: ['California', 'Michigan', 'North Carolina', 'Texas'],

    averageExperience: '1-3 years',
    jobSatisfactionRating: 4.0,
    workLifeBalance: 4.2,
    demandLevel: 'moderate'
  },

  {
    id: 'maintenance-technician',
    title: 'Maintenance Technician',
    category: 'maintenance_repair',
    description: 'Keep manufacturing equipment running smoothly through preventive maintenance, repairs, and troubleshooting.',
    detailedDescription: 'Maintenance Technicians are the backbone of manufacturing operations, ensuring all equipment operates efficiently and safely. They perform scheduled maintenance, diagnose mechanical and electrical problems, repair equipment, and implement improvements. This role requires strong mechanical and electrical skills, problem-solving abilities, and the flexibility to work in various environments.',

    salaryRange: {
      min: 40000,
      max: 65000,
      median: 52000,
      currency: 'USD'
    },
    jobGrowthRate: '+13%',
    jobOutlook: 'fast_growing',

    requiredSkills: [
      'Mechanical Systems',
      'Electrical Troubleshooting',
      'Hydraulics & Pneumatics',
      'Welding & Fabrication',
      'Preventive Maintenance',
      'Safety Procedures'
    ],
    preferredSkills: [
      'PLC Basics',
      'Vibration Analysis',
      'Motor Controls',
      'Predictive Maintenance',
      'CMMS Software',
      'Blueprint Reading'
    ],
    competencyRequirements: {
      mechanical_aptitude: 5,
      electrical_knowledge: 4,
      computer_literacy: 3,
      problem_solving: 5
    },

    educationLevel: 'high_school',
    requiredCertifications: [],
    recommendedCertifications: [
      'OSHA 30-Hour Safety',
      'EPA 608 Refrigerant Handling',
      'NIMS Maintenance Certification',
      'AWS Welding Certification'
    ],

    workEnvironment: ['Factory Floor', 'Outdoor Equipment', 'Confined Spaces'],
    physicalRequirements: ['Heavy Lifting', 'Climbing', 'Crawling', 'Work in Various Positions'],
    scheduleTypes: ['Rotating Shifts', '24/7 On-call', 'Emergency Response'],

    entryLevel: true,
    careerProgression: ['Maintenance Helper', 'Maintenance Tech', 'Senior Tech', 'Maintenance Supervisor'],
    relatedRoles: ['Reliability Engineer', 'Facilities Manager', 'Equipment Specialist'],

    industries: ['Manufacturing', 'Power Generation', 'Chemical Processing', 'Food & Beverage'],
    companyTypes: ['Production Facilities', 'Maintenance Contractors', 'Utility Companies'],
    geographicDemand: ['Texas', 'Louisiana', 'Pennsylvania', 'Ohio'],

    averageExperience: '0-3 years',
    jobSatisfactionRating: 4.1,
    workLifeBalance: 3.5,
    demandLevel: 'very_high'
  },

  {
    id: 'process-improvement-specialist',
    title: 'Process Improvement Specialist',
    category: 'process_improvement',
    description: 'Optimize manufacturing processes for efficiency, quality, and cost-effectiveness using data analysis and continuous improvement methodologies.',
    detailedDescription: 'Process Improvement Specialists analyze manufacturing operations to identify inefficiencies, waste, and opportunities for enhancement. They use Lean Manufacturing principles, Six Sigma methodologies, and data analysis to design and implement improvements. This role combines analytical thinking, project management, and change management skills to drive operational excellence.',

    salaryRange: {
      min: 48000,
      max: 72000,
      median: 60000,
      currency: 'USD'
    },
    jobGrowthRate: '+10%',
    jobOutlook: 'fast_growing',

    requiredSkills: [
      'Lean Manufacturing',
      'Six Sigma',
      'Data Analysis',
      'Process Mapping',
      'Project Management',
      'Statistical Analysis'
    ],
    preferredSkills: [
      'Change Management',
      'Value Stream Mapping',
      'Kaizen Events',
      'Root Cause Analysis',
      'Cost-Benefit Analysis',
      'Training & Development'
    ],
    competencyRequirements: {
      mechanical_aptitude: 3,
      electrical_knowledge: 2,
      computer_literacy: 5,
      problem_solving: 5
    },

    educationLevel: 'bachelor',
    requiredCertifications: [],
    recommendedCertifications: [
      'Six Sigma Black Belt',
      'Lean Certification',
      'Project Management Professional (PMP)',
      'APICS Supply Chain Certification'
    ],

    workEnvironment: ['Office', 'Production Floor', 'Meeting Rooms'],
    physicalRequirements: ['Minimal Physical Requirements', 'Occasional Floor Walking'],
    scheduleTypes: ['Day Shift', 'Standard Business Hours', 'Some Travel'],

    entryLevel: false,
    careerProgression: ['Process Analyst', 'Improvement Specialist', 'Continuous Improvement Manager', 'Operations Director'],
    relatedRoles: ['Industrial Engineer', 'Operations Manager', 'Quality Engineer'],

    industries: ['Automotive', 'Aerospace', 'Healthcare', 'Consumer Goods', 'Electronics'],
    companyTypes: ['Large Manufacturers', 'Consulting Firms', 'Healthcare Systems'],
    geographicDemand: ['Michigan', 'California', 'North Carolina', 'Illinois'],

    averageExperience: '3-7 years',
    jobSatisfactionRating: 4.3,
    workLifeBalance: 4.0,
    demandLevel: 'high'
  },

  {
    id: 'production-supervisor',
    title: 'Production Supervisor',
    category: 'production_operations',
    description: 'Lead production teams to meet quality, safety, and efficiency goals while managing daily manufacturing operations.',
    detailedDescription: 'Production Supervisors oversee daily manufacturing operations, managing teams of operators and technicians to ensure production goals are met safely and efficiently. They coordinate workflow, solve operational problems, ensure quality standards, and serve as the link between management and production workers. This role requires leadership skills, technical knowledge, and the ability to make quick decisions under pressure.',

    salaryRange: {
      min: 45000,
      max: 68000,
      median: 56000,
      currency: 'USD'
    },
    jobGrowthRate: '+5%',
    jobOutlook: 'stable',

    requiredSkills: [
      'Team Leadership',
      'Production Planning',
      'Quality Management',
      'Safety Management',
      'Problem Solving',
      'Communication'
    ],
    preferredSkills: [
      'Lean Manufacturing',
      'Performance Management',
      'Budget Management',
      'Training & Development',
      'Conflict Resolution',
      'ERP Systems'
    ],
    competencyRequirements: {
      mechanical_aptitude: 3,
      electrical_knowledge: 3,
      computer_literacy: 4,
      problem_solving: 5
    },

    educationLevel: 'associate',
    requiredCertifications: [],
    recommendedCertifications: [
      'OSHA 30-Hour Safety',
      'Frontline Leadership Certificate',
      'Lean Six Sigma Green Belt',
      'Production and Operations Management'
    ],

    workEnvironment: ['Production Floor', 'Office', 'Meeting Rooms'],
    physicalRequirements: ['Walking', 'Standing', 'Occasional Lifting'],
    scheduleTypes: ['Rotating Shifts', 'Weekend Work', 'Emergency Coverage'],

    entryLevel: false,
    careerProgression: ['Team Leader', 'Supervisor', 'Production Manager', 'Plant Manager'],
    relatedRoles: ['Operations Manager', 'Quality Manager', 'Manufacturing Engineer'],

    industries: ['Manufacturing', 'Food Processing', 'Chemical', 'Automotive', 'Textiles'],
    companyTypes: ['Manufacturing Plants', 'Processing Facilities', 'Assembly Operations'],
    geographicDemand: ['Southeast', 'Midwest', 'Texas', 'California'],

    averageExperience: '3-8 years',
    jobSatisfactionRating: 3.9,
    workLifeBalance: 3.4,
    demandLevel: 'moderate'
  },

  {
    id: 'safety-coordinator',
    title: 'Safety Coordinator',
    category: 'safety_compliance',
    description: 'Develop and implement safety programs to protect workers and ensure compliance with regulatory requirements.',
    detailedDescription: 'Safety Coordinators are responsible for creating and maintaining safe work environments in manufacturing facilities. They develop safety policies, conduct training, investigate accidents, perform safety audits, and ensure compliance with OSHA and other regulatory requirements. This role combines technical safety knowledge with communication and training skills to protect workers and minimize risk.',

    salaryRange: {
      min: 43000,
      max: 65000,
      median: 54000,
      currency: 'USD'
    },
    jobGrowthRate: '+8%',
    jobOutlook: 'growing',

    requiredSkills: [
      'OSHA Regulations',
      'Safety Program Development',
      'Incident Investigation',
      'Safety Training',
      'Risk Assessment',
      'Regulatory Compliance'
    ],
    preferredSkills: [
      'Environmental Compliance',
      'Industrial Hygiene',
      'Emergency Response',
      'Behavioral Safety',
      'Safety Data Analysis',
      'Audit Skills'
    ],
    competencyRequirements: {
      mechanical_aptitude: 3,
      electrical_knowledge: 3,
      computer_literacy: 4,
      problem_solving: 4
    },

    educationLevel: 'bachelor',
    requiredCertifications: ['OSHA 30-Hour Safety'],
    recommendedCertifications: [
      'Certified Safety Professional (CSP)',
      'Associate Safety Professional (ASP)',
      'Construction Health and Safety Technician (CHST)',
      'NEBOSH General Certificate'
    ],

    workEnvironment: ['Office', 'Production Floor', 'Various Facility Areas'],
    physicalRequirements: ['Walking', 'Climbing', 'Working in Various Conditions'],
    scheduleTypes: ['Day Shift', 'Some Emergency Response', 'Occasional Travel'],

    entryLevel: false,
    careerProgression: ['Safety Assistant', 'Safety Coordinator', 'Safety Manager', 'EHS Director'],
    relatedRoles: ['Environmental Specialist', 'Compliance Manager', 'Risk Manager'],

    industries: ['Manufacturing', 'Construction', 'Chemical', 'Oil & Gas', 'Mining'],
    companyTypes: ['Manufacturing Companies', 'Consulting Firms', 'Government Agencies'],
    geographicDemand: ['Texas', 'California', 'Pennsylvania', 'Louisiana'],

    averageExperience: '2-5 years',
    jobSatisfactionRating: 4.2,
    workLifeBalance: 4.1,
    demandLevel: 'high'
  }
]

// Helper functions for career data
export const getCareersByCategory = (category: CareerCategory): CareerRole[] => {
  return manufacturingCareers.filter(career => career.category === category)
}

export const getCareerById = (id: string): CareerRole | undefined => {
  return manufacturingCareers.find(career => career.id === id)
}

export const getCareerCategories = (): { category: CareerCategory; label: string; description: string }[] => {
  return [
    {
      category: 'automation_control',
      label: 'Automation & Control',
      description: 'Work with automated systems, PLCs, robotics, and control technologies'
    },
    {
      category: 'quality_assurance',
      label: 'Quality Assurance',
      description: 'Ensure products meet standards through testing, inspection, and analysis'
    },
    {
      category: 'maintenance_repair',
      label: 'Maintenance & Repair',
      description: 'Keep equipment running through maintenance, troubleshooting, and repairs'
    },
    {
      category: 'process_improvement',
      label: 'Process Improvement',
      description: 'Optimize operations through data analysis and continuous improvement'
    },
    {
      category: 'production_operations',
      label: 'Production Operations',
      description: 'Manage daily production activities and lead manufacturing teams'
    },
    {
      category: 'safety_compliance',
      label: 'Safety & Compliance',
      description: 'Develop safety programs and ensure regulatory compliance'
    }
  ]
}

export const getRecommendedCareers = (skillsResults?: any): CareerRole[] => {
  // If no skills results provided, return a balanced selection
  if (!skillsResults) {
    return [
      manufacturingCareers.find(c => c.id === 'maintenance-technician')!,
      manufacturingCareers.find(c => c.id === 'quality-control-specialist')!,
      manufacturingCareers.find(c => c.id === 'automation-technician')!
    ]
  }

  // Simple recommendation based on highest competency scores
  const competencies = skillsResults.competencyScores || []
  const topCompetency = competencies.reduce((prev: any, current: any) =>
    (current.score > prev.score) ? current : prev, competencies[0])

  // Return careers that match the top competency area
  return manufacturingCareers
    .filter(career => career.competencyRequirements[topCompetency?.area] >= 4)
    .slice(0, 3)
}