import { Course } from '../context/AppContext';

export const coursesData: Course[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBjb21wdXRlciUyMHNjcmVlbnxlbnwxfHx8fDE3NzI3MTI0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Complete Web Development Bootcamp 2026',
    instructor: 'Dr. Angela Yu',
    rating: 4.8,
    students: 45320,
    duration: '52 hours',
    price: '$89',
    level: 'Beginner',
    category: 'Programming',
    description: 'Learn web development from scratch. This comprehensive course covers HTML, CSS, JavaScript, React, Node.js, and more. Build real-world projects and launch your career as a full-stack developer.',
    curriculum: [
      { title: 'Web Development Fundamentals', lessons: ['HTML Basics', 'CSS Styling', 'JavaScript Introduction', 'DOM Manipulation'] },
      { title: 'Frontend Development', lessons: ['React Basics', 'State Management', 'React Router', 'API Integration'] },
      { title: 'Backend Development', lessons: ['Node.js & Express', 'MongoDB', 'Authentication', 'REST APIs'] },
      { title: 'Final Projects', lessons: ['Portfolio Website', 'E-commerce Store', 'Social Media App'] }
    ],
    learningOutcomes: [
      'Build responsive websites using HTML, CSS, and JavaScript',
      'Create dynamic web applications with React',
      'Develop backend APIs with Node.js and Express',
      'Work with databases using MongoDB',
      'Deploy applications to production'
    ],
    requirements: ['A computer with internet connection', 'No programming experience required', 'Willingness to learn']
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1758685734312-5134968399a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoZW1hdGljcyUyMGVkdWNhdGlvbiUyMGNoYWxrYm9hcmR8ZW58MXx8fHwxNzcyNzEyNDkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Advanced Calculus for University Students',
    instructor: 'Prof. Robert Chen',
    rating: 4.9,
    students: 12840,
    duration: '38 hours',
    price: '$79',
    level: 'Advanced',
    category: 'Mathematics',
    description: 'Master advanced calculus concepts including multivariable calculus, differential equations, and vector calculus. Perfect for university students and STEM professionals.',
    curriculum: [
      { title: 'Multivariable Calculus', lessons: ['Partial Derivatives', 'Multiple Integrals', 'Vector Fields', 'Line Integrals'] },
      { title: 'Differential Equations', lessons: ['First-Order ODEs', 'Second-Order ODEs', 'Systems of ODEs', 'Laplace Transforms'] },
      { title: 'Vector Calculus', lessons: ['Gradient, Divergence, Curl', "Green's Theorem", "Stokes' Theorem", 'Divergence Theorem'] }
    ],
    learningOutcomes: [
      'Solve complex multivariable calculus problems',
      'Understand and apply differential equations',
      'Master vector calculus concepts',
      'Apply calculus to real-world problems'
    ],
    requirements: ['Completion of Calculus I and II', 'Strong algebra skills', 'Basic understanding of functions']
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1758691736545-5c33b6255dca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzcyNjEzNTg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'MBA Essentials: Business Strategy & Leadership',
    instructor: 'Michael Porter',
    rating: 4.7,
    students: 28950,
    duration: '45 hours',
    price: '$129',
    level: 'Intermediate',
    category: 'Business',
    description: 'Learn essential MBA concepts including business strategy, leadership, financial management, and organizational behavior. Perfect for aspiring managers and entrepreneurs.',
    curriculum: [
      { title: 'Strategic Management', lessons: ['Competitive Analysis', 'Business Models', 'Strategic Planning', 'Innovation Strategy'] },
      { title: 'Leadership & Management', lessons: ['Leadership Styles', 'Team Management', 'Change Management', 'Decision Making'] },
      { title: 'Financial Management', lessons: ['Financial Statements', 'Budgeting', 'Investment Analysis', 'Risk Management'] }
    ],
    learningOutcomes: [
      'Develop effective business strategies',
      'Lead and manage teams successfully',
      'Understand financial management principles',
      'Make data-driven business decisions'
    ],
    requirements: ['Basic business knowledge recommended', 'Interest in management and leadership']
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1608037222022-62649819f8aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMGV4cGVyaW1lbnR8ZW58MXx8fHwxNzcyNjMxODk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Chemistry Fundamentals for High School',
    instructor: 'Dr. Sarah Johnson',
    rating: 4.6,
    students: 15670,
    duration: '28 hours',
    price: '$49',
    level: 'Beginner',
    category: 'Science',
    description: 'Comprehensive high school chemistry course covering all fundamental concepts. Includes interactive demonstrations and practice problems.',
    curriculum: [
      { title: 'Matter and Energy', lessons: ['States of Matter', 'Atomic Structure', 'Periodic Table', 'Chemical Bonding'] },
      { title: 'Chemical Reactions', lessons: ['Types of Reactions', 'Balancing Equations', 'Stoichiometry', 'Reaction Rates'] },
      { title: 'Solutions and Acids', lessons: ['Solutions', 'Concentration', 'Acids and Bases', 'pH Scale'] }
    ],
    learningOutcomes: [
      'Understand basic chemistry concepts',
      'Balance chemical equations',
      'Solve stoichiometry problems',
      'Prepare for chemistry exams'
    ],
    requirements: ['High school level math', 'No prior chemistry knowledge required']
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1766802981949-3a577f87a2c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBkZXNpZ24lMjBjcmVhdGl2ZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzI3MTI0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Graphic Design Masterclass: Adobe Creative Suite',
    instructor: 'Lindsay Marsh',
    rating: 4.8,
    students: 32100,
    duration: '42 hours',
    price: '$99',
    level: 'All Levels',
    category: 'Design',
    description: 'Master Adobe Photoshop, Illustrator, and InDesign. Learn professional design techniques and create stunning visual content.',
    curriculum: [
      { title: 'Adobe Photoshop', lessons: ['Interface & Tools', 'Photo Editing', 'Layer Masking', 'Text Effects'] },
      { title: 'Adobe Illustrator', lessons: ['Vector Graphics', 'Logo Design', 'Typography', 'Icon Design'] },
      { title: 'Adobe InDesign', lessons: ['Layout Design', 'Print Design', 'Digital Publishing', 'Portfolio Creation'] }
    ],
    learningOutcomes: [
      'Master Adobe Creative Suite applications',
      'Create professional designs',
      'Build a design portfolio',
      'Work on real client projects'
    ],
    requirements: ['Adobe Creative Cloud subscription', 'Computer meeting Adobe software requirements']
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1565022536102-f7645c84354a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMGxlYXJuaW5nJTIwYm9va3N8ZW58MXx8fHwxNzcyNjc0NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Spanish for Beginners: Complete Course',
    instructor: 'Maria Garcia',
    rating: 4.7,
    students: 19230,
    duration: '35 hours',
    price: '$59',
    level: 'Beginner',
    category: 'Languages',
    description: 'Learn Spanish from scratch with this comprehensive beginner course. Includes audio lessons, interactive exercises, and cultural insights.',
    curriculum: [
      { title: 'Spanish Basics', lessons: ['Alphabet & Pronunciation', 'Greetings', 'Numbers', 'Basic Phrases'] },
      { title: 'Grammar Foundations', lessons: ['Verb Conjugation', 'Gender & Articles', 'Adjectives', 'Present Tense'] },
      { title: 'Practical Spanish', lessons: ['Conversations', 'Travel Spanish', 'Restaurant & Shopping', 'Past Tense'] }
    ],
    learningOutcomes: [
      'Hold basic conversations in Spanish',
      'Understand Spanish grammar fundamentals',
      'Build a vocabulary of 500+ words',
      'Navigate travel situations in Spanish'
    ],
    requirements: ['No prior Spanish knowledge required', 'Commitment to practice daily']
  },
  {
    id: '7',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHByb2R1Y3Rpb24lMjBzdHVkaW98ZW58MXx8fHwxNzcyNzEyNDUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Music Production in Logic Pro X',
    instructor: 'Jason Allen',
    rating: 4.5,
    students: 8920,
    duration: '32 hours',
    price: '$89',
    level: 'Intermediate',
    category: 'Music',
    description: 'Learn professional music production techniques using Logic Pro X. Create, mix, and master your own tracks.',
    curriculum: [
      { title: 'Logic Pro Basics', lessons: ['Interface Overview', 'MIDI Recording', 'Audio Recording', 'Virtual Instruments'] },
      { title: 'Music Production', lessons: ['Beat Making', 'Melody Creation', 'Arrangement', 'Sound Design'] },
      { title: 'Mixing & Mastering', lessons: ['EQ & Compression', 'Effects', 'Automation', 'Final Mastering'] }
    ],
    learningOutcomes: [
      'Navigate Logic Pro X professionally',
      'Produce complete music tracks',
      'Mix and master your productions',
      'Create commercial-quality music'
    ],
    requirements: ['Logic Pro X software', 'Mac computer', 'Basic music theory helpful']
  },
  {
    id: '8',
    image: 'https://images.unsplash.com/photo-1632834380561-d1e05839a33a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwc3R1ZGVudHN8ZW58MXx8fHwxNzcyNTk4MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'SAT Prep Course: Ace Your College Entrance Exam',
    instructor: 'David Lee',
    rating: 4.9,
    students: 24560,
    duration: '40 hours',
    price: '$119',
    level: 'All Levels',
    category: 'Test Prep',
    description: 'Comprehensive SAT preparation course with practice tests, strategies, and personalized feedback. Achieve your target score.',
    curriculum: [
      { title: 'SAT Math', lessons: ['Algebra', 'Geometry', 'Trigonometry', 'Problem Solving'] },
      { title: 'Reading & Writing', lessons: ['Reading Comprehension', 'Grammar Rules', 'Essay Writing', 'Vocabulary'] },
      { title: 'Test Strategies', lessons: ['Time Management', 'Question Analysis', 'Practice Tests', 'Score Improvement'] }
    ],
    learningOutcomes: [
      'Improve SAT score significantly',
      'Master test-taking strategies',
      'Build confidence for exam day',
      'Understand all SAT topics thoroughly'
    ],
    requirements: ['High school level knowledge', 'Commitment to practice']
  }
];

export const categories = [
  { id: 'programming', name: 'Programming & IT', courseCount: 850 },
  { id: 'mathematics', name: 'Mathematics', courseCount: 420 },
  { id: 'business', name: 'Business & MBA', courseCount: 650 },
  { id: 'design', name: 'Design & Arts', courseCount: 380 },
  { id: 'science', name: 'Science', courseCount: 520 },
  { id: 'languages', name: 'Languages', courseCount: 290 },
  { id: 'music', name: 'Music', courseCount: 180 },
  { id: 'test-prep', name: 'Test Prep', courseCount: 340 }
];
