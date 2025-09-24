import { AssessmentQuestion, CompetencyArea } from '../types/assessment'

export const mechanicalAptitudeQuestions: AssessmentQuestion[] = [
  {
    id: 'mech_01',
    type: 'multiple_choice',
    competencyArea: 'mechanical_aptitude',
    question: 'Which tool is best suited for measuring the internal diameter of a pipe?',
    options: ['Caliper', 'Micrometer', 'Ruler', 'Protractor'],
    correctAnswer: 'Caliper',
    weight: 1,
    explanation: 'Calipers are specifically designed to measure internal and external dimensions accurately.'
  },
  {
    id: 'mech_02',
    type: 'multiple_choice',
    competencyArea: 'mechanical_aptitude',
    question: 'In a gear system, if the driving gear has 20 teeth and the driven gear has 60 teeth, what is the gear ratio?',
    options: ['1:3', '3:1', '20:60', '1:1'],
    correctAnswer: '1:3',
    weight: 2,
    explanation: 'Gear ratio is calculated as driven teeth ÷ driving teeth = 60 ÷ 20 = 3:1 or 1:3 (driving to driven).'
  },
  {
    id: 'mech_03',
    type: 'true_false',
    competencyArea: 'mechanical_aptitude',
    question: 'A higher torque value always means higher rotational speed.',
    correctAnswer: false,
    weight: 1,
    explanation: 'Torque and rotational speed are inversely related in many mechanical systems. Higher torque often means lower speed.'
  },
  {
    id: 'mech_04',
    type: 'multiple_choice',
    competencyArea: 'mechanical_aptitude',
    question: 'What type of bearing would be best for handling both radial and axial loads?',
    options: ['Ball bearing', 'Roller bearing', 'Thrust bearing', 'Angular contact bearing'],
    correctAnswer: 'Angular contact bearing',
    weight: 2,
    explanation: 'Angular contact bearings are specifically designed to handle combined radial and axial loads.'
  },
  {
    id: 'mech_05',
    type: 'scale',
    competencyArea: 'mechanical_aptitude',
    question: 'Rate your comfort level with reading technical drawings and blueprints (1 = Not comfortable, 5 = Very comfortable)',
    weight: 1
  }
]

export const electricalKnowledgeQuestions: AssessmentQuestion[] = [
  {
    id: 'elec_01',
    type: 'multiple_choice',
    competencyArea: 'electrical_knowledge',
    question: 'What is the relationship between voltage, current, and resistance in Ohm\'s Law?',
    options: ['V = I × R', 'V = I ÷ R', 'V = I + R', 'V = I - R'],
    correctAnswer: 'V = I × R',
    weight: 2,
    explanation: 'Ohm\'s Law states that Voltage equals Current multiplied by Resistance (V = I × R).'
  },
  {
    id: 'elec_02',
    type: 'true_false',
    competencyArea: 'electrical_knowledge',
    question: 'AC current changes direction periodically, while DC current flows in one direction.',
    correctAnswer: true,
    weight: 1,
    explanation: 'This is the fundamental difference between AC (Alternating Current) and DC (Direct Current).'
  },
  {
    id: 'elec_03',
    type: 'multiple_choice',
    competencyArea: 'electrical_knowledge',
    question: 'Which safety device is designed to protect electrical circuits from overcurrent?',
    options: ['Capacitor', 'Transformer', 'Circuit breaker', 'Resistor'],
    correctAnswer: 'Circuit breaker',
    weight: 2,
    explanation: 'Circuit breakers automatically interrupt electrical flow when current exceeds safe levels.'
  },
  {
    id: 'elec_04',
    type: 'multiple_choice',
    competencyArea: 'electrical_knowledge',
    question: 'In a parallel circuit, if one component fails, what happens to the others?',
    options: ['They all stop working', 'They continue working normally', 'They work at reduced capacity', 'They work at increased capacity'],
    correctAnswer: 'They continue working normally',
    weight: 2,
    explanation: 'In parallel circuits, each component has its own path, so failure of one doesn\'t affect others.'
  },
  {
    id: 'elec_05',
    type: 'scale',
    competencyArea: 'electrical_knowledge',
    question: 'Rate your experience with electrical safety procedures (1 = No experience, 5 = Very experienced)',
    weight: 1
  }
]

export const computerLiteracyQuestions: AssessmentQuestion[] = [
  {
    id: 'comp_01',
    type: 'multiple_choice',
    competencyArea: 'computer_literacy',
    question: 'What does PLC stand for in industrial automation?',
    options: ['Programmable Logic Controller', 'Programmable Logic Computer', 'Process Logic Controller', 'Programmable Linear Computer'],
    correctAnswer: 'Programmable Logic Controller',
    weight: 2,
    explanation: 'PLC stands for Programmable Logic Controller, a key component in industrial automation.'
  },
  {
    id: 'comp_02',
    type: 'true_false',
    competencyArea: 'computer_literacy',
    question: 'HMI (Human Machine Interface) systems allow operators to interact with industrial equipment.',
    correctAnswer: true,
    weight: 1,
    explanation: 'HMI systems provide the interface between human operators and automated systems.'
  },
  {
    id: 'comp_03',
    type: 'multiple_choice',
    competencyArea: 'computer_literacy',
    question: 'Which type of network is commonly used in industrial settings for connecting devices?',
    options: ['WiFi', 'Ethernet', 'Bluetooth', 'All of the above'],
    correctAnswer: 'All of the above',
    weight: 2,
    explanation: 'Modern industrial networks use various technologies including Ethernet, WiFi, and Bluetooth depending on the application.'
  },
  {
    id: 'comp_04',
    type: 'scale',
    competencyArea: 'computer_literacy',
    question: 'Rate your comfort level with using computer software for data analysis (1 = Not comfortable, 5 = Very comfortable)',
    weight: 1
  },
  {
    id: 'comp_05',
    type: 'multiple_choice',
    competencyArea: 'computer_literacy',
    question: 'What is the primary purpose of a SCADA system?',
    options: ['Store data', 'Control and monitor industrial processes', 'Send emails', 'Create reports'],
    correctAnswer: 'Control and monitor industrial processes',
    weight: 2,
    explanation: 'SCADA (Supervisory Control and Data Acquisition) systems are used to control and monitor industrial processes.'
  }
]

export const problemSolvingQuestions: AssessmentQuestion[] = [
  {
    id: 'prob_01',
    type: 'multiple_choice',
    competencyArea: 'problem_solving',
    question: 'A machine suddenly stops working during production. What should be your first step?',
    options: ['Call maintenance immediately', 'Check safety systems and error messages', 'Restart the machine', 'Continue with other tasks'],
    correctAnswer: 'Check safety systems and error messages',
    weight: 2,
    explanation: 'Safety first, then gathering information about the problem is the best initial approach.'
  },
  {
    id: 'prob_02',
    type: 'multiple_choice',
    competencyArea: 'problem_solving',
    question: 'When troubleshooting, which approach is most effective?',
    options: ['Try random solutions until something works', 'Start with the most complex potential cause', 'Follow a systematic process from simple to complex', 'Replace all components'],
    correctAnswer: 'Follow a systematic process from simple to complex',
    weight: 2,
    explanation: 'Systematic troubleshooting from simple to complex causes is the most efficient approach.'
  },
  {
    id: 'prob_03',
    type: 'true_false',
    competencyArea: 'problem_solving',
    question: 'Documenting problems and solutions helps prevent future issues and aids learning.',
    correctAnswer: true,
    weight: 1,
    explanation: 'Documentation is crucial for continuous improvement and knowledge sharing in manufacturing.'
  },
  {
    id: 'prob_04',
    type: 'scale',
    competencyArea: 'problem_solving',
    question: 'Rate your ability to remain calm under pressure when solving urgent problems (1 = Struggle to stay calm, 5 = Very calm under pressure)',
    weight: 1
  },
  {
    id: 'prob_05',
    type: 'multiple_choice',
    competencyArea: 'problem_solving',
    question: 'You notice a gradual decrease in product quality. What\'s the best approach?',
    options: ['Wait to see if it gets worse', 'Immediately stop production', 'Investigate potential causes systematically', 'Speed up production to compensate'],
    correctAnswer: 'Investigate potential causes systematically',
    weight: 2,
    explanation: 'Gradual quality issues require systematic investigation to identify root causes before they become major problems.'
  }
]

// Combine all questions into a single pool
export const allAssessmentQuestions: AssessmentQuestion[] = [
  ...mechanicalAptitudeQuestions,
  ...electricalKnowledgeQuestions,
  ...computerLiteracyQuestions,
  ...problemSolvingQuestions
]

// Function to get a balanced selection of questions
export const getAssessmentQuestions = (totalQuestions: number = 18): AssessmentQuestion[] => {
  const questionsPerArea = Math.floor(totalQuestions / 4)
  const extraQuestions = totalQuestions % 4

  const selectedQuestions: AssessmentQuestion[] = []

  // Get questions from each area
  const areas: CompetencyArea[] = ['mechanical_aptitude', 'electrical_knowledge', 'computer_literacy', 'problem_solving']

  areas.forEach((area, index) => {
    const areaQuestions = allAssessmentQuestions.filter(q => q.competencyArea === area)
    const numToTake = questionsPerArea + (index < extraQuestions ? 1 : 0)

    // Shuffle and take required number
    const shuffled = [...areaQuestions].sort(() => Math.random() - 0.5)
    selectedQuestions.push(...shuffled.slice(0, numToTake))
  })

  // Final shuffle of all selected questions
  return selectedQuestions.sort(() => Math.random() - 0.5)
}

// Get questions by competency area
export const getQuestionsByArea = (area: CompetencyArea): AssessmentQuestion[] => {
  return allAssessmentQuestions.filter(q => q.competencyArea === area)
}

// Get question counts by area
export const getQuestionCounts = () => {
  const counts: Record<CompetencyArea, number> = {
    mechanical_aptitude: mechanicalAptitudeQuestions.length,
    electrical_knowledge: electricalKnowledgeQuestions.length,
    computer_literacy: computerLiteracyQuestions.length,
    problem_solving: problemSolvingQuestions.length
  }
  return counts
}