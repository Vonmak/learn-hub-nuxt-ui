export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Quiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  isFree: boolean;
}

export interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
  quiz?: Quiz;
}

export interface Course {
  id: string;
  image: string;
  title: string;
  instructor: string;
  instructorId: string;
  rating: number;
  students: number;
  duration: string;
  price: string;
  level: string;
  category: string;
  description?: string;
  curriculum?: Section[];
  learningOutcomes?: string[];
  requirements?: string[];
  status?: 'draft' | 'pending' | 'published' | 'rejected';
}

export interface Coupon {
  code: string;
  discount: number;
  description: string;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  joinDate: string;
  status: 'active' | 'suspended';
  enrolledCourses: number;
}

const YT = 'https://www.youtube.com/embed/';
const VIDS = [
  `${YT}rfscVS0vtbw`,
  `${YT}PkZNo7MFNFg`,
  `${YT}WUvTyaaNkzM`,
  `${YT}7lCDEYXw3mM`,
  `${YT}1Rs2ND1ryYc`,
  `${YT}qlWr6-kWEOw`,
  `${YT}GIs9H5LXDsU`,
  `${YT}9K4SQqrDcxQ`,
];

export const coursesData: Course[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBjb21wdXRlciUyMHNjcmVlbnxlbnwxfHx8fDE3NzI3MTI0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Complete Web Development Bootcamp 2026',
    instructor: 'Dr. Angela Yu',
    instructorId: 'inst_1',
    rating: 4.8,
    students: 45320,
    duration: '52 hours',
    price: '$89',
    level: 'Beginner',
    category: 'Programming',
    status: 'published',
    description: 'Learn web development from scratch. This comprehensive course covers HTML, CSS, JavaScript, React, Node.js, and more. Build real-world projects and launch your career as a full-stack developer.',
    curriculum: [
      {
        id: 's1-1',
        title: 'Web Development Fundamentals',
        lessons: [
          { id: 'l1-1', title: 'HTML Basics', duration: '12:00', videoUrl: VIDS[0], isFree: true },
          { id: 'l1-2', title: 'CSS Styling', duration: '18:00', videoUrl: VIDS[1], isFree: true },
          { id: 'l1-3', title: 'JavaScript Introduction', duration: '22:00', videoUrl: VIDS[2], isFree: false },
          { id: 'l1-4', title: 'DOM Manipulation', duration: '15:00', videoUrl: VIDS[3], isFree: false },
        ],
        quiz: {
          id: 'q1-1',
          title: 'Web Fundamentals Quiz',
          questions: [
            { id: 'qq1', question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'High-Tech Machine Language', 'HyperText Machine Language', 'None of the above'], correctAnswer: 0 },
            { id: 'qq2', question: 'Which CSS property controls text color?', options: ['font-color', 'text-color', 'color', 'foreground'], correctAnswer: 2 },
            { id: 'qq3', question: 'Which method selects an element by ID in JavaScript?', options: ['querySelector', 'getElementById', 'getElement', 'selectById'], correctAnswer: 1 },
          ],
        },
      },
      {
        id: 's1-2',
        title: 'Frontend Development',
        lessons: [
          { id: 'l1-5', title: 'React Basics', duration: '25:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l1-6', title: 'State Management', duration: '20:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l1-7', title: 'React Router', duration: '14:00', videoUrl: VIDS[1], isFree: false },
          { id: 'l1-8', title: 'API Integration', duration: '18:00', videoUrl: VIDS[2], isFree: false },
        ],
        quiz: {
          id: 'q1-2',
          title: 'React Fundamentals Quiz',
          questions: [
            { id: 'qq4', question: 'What hook is used to manage local state in React?', options: ['useEffect', 'useRef', 'useState', 'useContext'], correctAnswer: 2 },
            { id: 'qq5', question: 'What does JSX stand for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JavaScript Syntax', 'None'], correctAnswer: 0 },
          ],
        },
      },
      {
        id: 's1-3',
        title: 'Backend Development',
        lessons: [
          { id: 'l1-9', title: 'Node.js & Express', duration: '28:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l1-10', title: 'MongoDB', duration: '22:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l1-11', title: 'Authentication', duration: '20:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l1-12', title: 'REST APIs', duration: '16:00', videoUrl: VIDS[1], isFree: false },
        ],
      },
      {
        id: 's1-4',
        title: 'Final Projects',
        lessons: [
          { id: 'l1-13', title: 'Portfolio Website', duration: '30:00', videoUrl: VIDS[2], isFree: false },
          { id: 'l1-14', title: 'E-commerce Store', duration: '45:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l1-15', title: 'Social Media App', duration: '50:00', videoUrl: VIDS[4], isFree: false },
        ],
      },
    ],
    learningOutcomes: [
      'Build responsive websites using HTML, CSS, and JavaScript',
      'Create dynamic web applications with React',
      'Develop backend APIs with Node.js and Express',
      'Work with databases using MongoDB',
      'Deploy applications to production',
    ],
    requirements: ['A computer with internet connection', 'No programming experience required', 'Willingness to learn'],
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1758685734312-5134968399a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoZW1hdGljcyUyMGVkdWNhdGlvbiUyMGNoYWxrYm9hcmR8ZW58MXx8fHwxNzcyNzEyNDkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Advanced Calculus for University Students',
    instructor: 'Prof. Robert Chen',
    instructorId: 'inst_2',
    rating: 4.9,
    students: 12840,
    duration: '38 hours',
    price: '$79',
    level: 'Advanced',
    category: 'Mathematics',
    status: 'published',
    description: 'Master advanced calculus concepts including multivariable calculus, differential equations, and vector calculus. Perfect for university students and STEM professionals.',
    curriculum: [
      {
        id: 's2-1',
        title: 'Multivariable Calculus',
        lessons: [
          { id: 'l2-1', title: 'Partial Derivatives', duration: '20:00', videoUrl: VIDS[1], isFree: true },
          { id: 'l2-2', title: 'Multiple Integrals', duration: '25:00', videoUrl: VIDS[2], isFree: false },
          { id: 'l2-3', title: 'Vector Fields', duration: '18:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l2-4', title: 'Line Integrals', duration: '22:00', videoUrl: VIDS[4], isFree: false },
        ],
        quiz: {
          id: 'q2-1',
          title: 'Multivariable Calculus Quiz',
          questions: [
            { id: 'qq6', question: 'A partial derivative measures change with respect to...', options: ['All variables simultaneously', 'One variable while others are fixed', 'Time only', 'None of the above'], correctAnswer: 1 },
            { id: 'qq7', question: 'What is the geometric meaning of a double integral?', options: ['Area under a curve', 'Volume under a surface', 'Length of a curve', 'Slope of a tangent'], correctAnswer: 1 },
          ],
        },
      },
      {
        id: 's2-2',
        title: 'Differential Equations',
        lessons: [
          { id: 'l2-5', title: 'First-Order ODEs', duration: '24:00', videoUrl: VIDS[5], isFree: false },
          { id: 'l2-6', title: 'Second-Order ODEs', duration: '28:00', videoUrl: VIDS[6], isFree: false },
          { id: 'l2-7', title: 'Systems of ODEs', duration: '22:00', videoUrl: VIDS[7], isFree: false },
          { id: 'l2-8', title: 'Laplace Transforms', duration: '20:00', videoUrl: VIDS[0], isFree: false },
        ],
      },
      {
        id: 's2-3',
        title: 'Vector Calculus',
        lessons: [
          { id: 'l2-9', title: 'Gradient, Divergence, Curl', duration: '26:00', videoUrl: VIDS[1], isFree: false },
          { id: 'l2-10', title: "Green's Theorem", duration: '20:00', videoUrl: VIDS[2], isFree: false },
          { id: 'l2-11', title: "Stokes' Theorem", duration: '22:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l2-12', title: 'Divergence Theorem', duration: '18:00', videoUrl: VIDS[4], isFree: false },
        ],
      },
    ],
    learningOutcomes: [
      'Solve complex multivariable calculus problems',
      'Understand and apply differential equations',
      'Master vector calculus concepts',
      'Apply calculus to real-world problems',
    ],
    requirements: ['Completion of Calculus I and II', 'Strong algebra skills', 'Basic understanding of functions'],
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1758691736545-5c33b6255dca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzcyNjEzNTg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'MBA Essentials: Business Strategy & Leadership',
    instructor: 'Michael Porter',
    instructorId: 'inst_3',
    rating: 4.7,
    students: 28950,
    duration: '45 hours',
    price: '$129',
    level: 'Intermediate',
    category: 'Business',
    status: 'published',
    description: 'Learn essential MBA concepts including business strategy, leadership, financial management, and organizational behavior. Perfect for aspiring managers and entrepreneurs.',
    curriculum: [
      {
        id: 's3-1',
        title: 'Strategic Management',
        lessons: [
          { id: 'l3-1', title: 'Competitive Analysis', duration: '22:00', videoUrl: VIDS[2], isFree: true },
          { id: 'l3-2', title: 'Business Models', duration: '18:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l3-3', title: 'Strategic Planning', duration: '20:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l3-4', title: 'Innovation Strategy', duration: '16:00', videoUrl: VIDS[5], isFree: false },
        ],
        quiz: {
          id: 'q3-1',
          title: 'Strategy Quiz',
          questions: [
            { id: 'qq8', question: "Porter's Five Forces analyzes...", options: ['Company finances', 'Industry competition structure', 'Employee satisfaction', 'Marketing channels'], correctAnswer: 1 },
            { id: 'qq9', question: 'A SWOT analysis stands for...', options: ['Strategy, Work, Operations, Tactics', 'Strengths, Weaknesses, Opportunities, Threats', 'Sales, Workflow, Output, Targets', 'None of the above'], correctAnswer: 1 },
          ],
        },
      },
      {
        id: 's3-2',
        title: 'Leadership & Management',
        lessons: [
          { id: 'l3-5', title: 'Leadership Styles', duration: '18:00', videoUrl: VIDS[6], isFree: false },
          { id: 'l3-6', title: 'Team Management', duration: '20:00', videoUrl: VIDS[7], isFree: false },
          { id: 'l3-7', title: 'Change Management', duration: '16:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l3-8', title: 'Decision Making', duration: '14:00', videoUrl: VIDS[1], isFree: false },
        ],
      },
      {
        id: 's3-3',
        title: 'Financial Management',
        lessons: [
          { id: 'l3-9', title: 'Financial Statements', duration: '22:00', videoUrl: VIDS[2], isFree: false },
          { id: 'l3-10', title: 'Budgeting', duration: '18:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l3-11', title: 'Investment Analysis', duration: '20:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l3-12', title: 'Risk Management', duration: '16:00', videoUrl: VIDS[5], isFree: false },
        ],
      },
    ],
    learningOutcomes: [
      'Develop effective business strategies',
      'Lead and manage teams successfully',
      'Understand financial management principles',
      'Make data-driven business decisions',
    ],
    requirements: ['Basic business knowledge recommended', 'Interest in management and leadership'],
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1608037222022-62649819f8aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMGV4cGVyaW1lbnR8ZW58MXx8fHwxNzcyNjMxODk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Chemistry Fundamentals for High School',
    instructor: 'Dr. Sarah Johnson',
    instructorId: 'inst_4',
    rating: 4.6,
    students: 15670,
    duration: '28 hours',
    price: '$49',
    level: 'Beginner',
    category: 'Science',
    status: 'published',
    description: 'Comprehensive high school chemistry course covering all fundamental concepts. Includes interactive demonstrations and practice problems.',
    curriculum: [
      {
        id: 's4-1',
        title: 'Matter and Energy',
        lessons: [
          { id: 'l4-1', title: 'States of Matter', duration: '14:00', videoUrl: VIDS[3], isFree: true },
          { id: 'l4-2', title: 'Atomic Structure', duration: '16:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l4-3', title: 'Periodic Table', duration: '18:00', videoUrl: VIDS[5], isFree: false },
          { id: 'l4-4', title: 'Chemical Bonding', duration: '20:00', videoUrl: VIDS[6], isFree: false },
        ],
        quiz: {
          id: 'q4-1',
          title: 'Matter & Energy Quiz',
          questions: [
            { id: 'qq10', question: 'How many protons does Carbon have?', options: ['4', '6', '8', '12'], correctAnswer: 1 },
            { id: 'qq11', question: 'What holds atoms together in a molecule?', options: ['Gravity', 'Magnetic force', 'Chemical bonds', 'Nuclear force'], correctAnswer: 2 },
          ],
        },
      },
      {
        id: 's4-2',
        title: 'Chemical Reactions',
        lessons: [
          { id: 'l4-5', title: 'Types of Reactions', duration: '16:00', videoUrl: VIDS[7], isFree: false },
          { id: 'l4-6', title: 'Balancing Equations', duration: '18:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l4-7', title: 'Stoichiometry', duration: '22:00', videoUrl: VIDS[1], isFree: false },
          { id: 'l4-8', title: 'Reaction Rates', duration: '14:00', videoUrl: VIDS[2], isFree: false },
        ],
      },
      {
        id: 's4-3',
        title: 'Solutions and Acids',
        lessons: [
          { id: 'l4-9', title: 'Solutions', duration: '12:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l4-10', title: 'Concentration', duration: '14:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l4-11', title: 'Acids and Bases', duration: '16:00', videoUrl: VIDS[5], isFree: false },
          { id: 'l4-12', title: 'pH Scale', duration: '12:00', videoUrl: VIDS[6], isFree: false },
        ],
      },
    ],
    learningOutcomes: [
      'Understand basic chemistry concepts',
      'Balance chemical equations',
      'Solve stoichiometry problems',
      'Prepare for chemistry exams',
    ],
    requirements: ['High school level math', 'No prior chemistry knowledge required'],
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1766802981949-3a577f87a2c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBkZXNpZ24lMjBjcmVhdGl2ZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzI3MTI0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Graphic Design Masterclass: Adobe Creative Suite',
    instructor: 'Lindsay Marsh',
    instructorId: 'inst_5',
    rating: 4.8,
    students: 32100,
    duration: '42 hours',
    price: '$99',
    level: 'All Levels',
    category: 'Design',
    status: 'published',
    description: 'Master Adobe Photoshop, Illustrator, and InDesign. Learn professional design techniques and create stunning visual content.',
    curriculum: [
      {
        id: 's5-1',
        title: 'Adobe Photoshop',
        lessons: [
          { id: 'l5-1', title: 'Interface & Tools', duration: '20:00', videoUrl: VIDS[4], isFree: true },
          { id: 'l5-2', title: 'Photo Editing', duration: '25:00', videoUrl: VIDS[5], isFree: false },
          { id: 'l5-3', title: 'Layer Masking', duration: '18:00', videoUrl: VIDS[6], isFree: false },
          { id: 'l5-4', title: 'Text Effects', duration: '16:00', videoUrl: VIDS[7], isFree: false },
        ],
        quiz: {
          id: 'q5-1',
          title: 'Photoshop Quiz',
          questions: [
            { id: 'qq12', question: 'What tool is used to remove backgrounds in Photoshop?', options: ['Brush Tool', 'Magic Wand / Quick Selection', 'Pencil Tool', 'Crop Tool'], correctAnswer: 1 },
            { id: 'qq13', question: 'What does "rasterizing" a layer mean?', options: ['Adding a filter', 'Converting vector to pixels', 'Merging layers', 'Rotating an image'], correctAnswer: 1 },
          ],
        },
      },
      {
        id: 's5-2',
        title: 'Adobe Illustrator',
        lessons: [
          { id: 'l5-5', title: 'Vector Graphics', duration: '22:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l5-6', title: 'Logo Design', duration: '28:00', videoUrl: VIDS[1], isFree: false },
          { id: 'l5-7', title: 'Typography', duration: '16:00', videoUrl: VIDS[2], isFree: false },
          { id: 'l5-8', title: 'Icon Design', duration: '20:00', videoUrl: VIDS[3], isFree: false },
        ],
      },
      {
        id: 's5-3',
        title: 'Adobe InDesign',
        lessons: [
          { id: 'l5-9', title: 'Layout Design', duration: '24:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l5-10', title: 'Print Design', duration: '20:00', videoUrl: VIDS[5], isFree: false },
          { id: 'l5-11', title: 'Digital Publishing', duration: '18:00', videoUrl: VIDS[6], isFree: false },
          { id: 'l5-12', title: 'Portfolio Creation', duration: '22:00', videoUrl: VIDS[7], isFree: false },
        ],
      },
    ],
    learningOutcomes: [
      'Master Adobe Creative Suite applications',
      'Create professional designs',
      'Build a design portfolio',
      'Work on real client projects',
    ],
    requirements: ['Adobe Creative Cloud subscription', 'Computer meeting Adobe software requirements'],
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1565022536102-f7645c84354a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMGxlYXJuaW5nJTIwYm9va3N8ZW58MXx8fHwxNzcyNjc0NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Spanish for Beginners: Complete Course',
    instructor: 'Maria Garcia',
    instructorId: 'inst_6',
    rating: 4.7,
    students: 19230,
    duration: '35 hours',
    price: '$59',
    level: 'Beginner',
    category: 'Languages',
    status: 'published',
    description: 'Learn Spanish from scratch with this comprehensive beginner course. Includes audio lessons, interactive exercises, and cultural insights.',
    curriculum: [
      {
        id: 's6-1',
        title: 'Spanish Basics',
        lessons: [
          { id: 'l6-1', title: 'Alphabet & Pronunciation', duration: '15:00', videoUrl: VIDS[5], isFree: true },
          { id: 'l6-2', title: 'Greetings', duration: '12:00', videoUrl: VIDS[6], isFree: true },
          { id: 'l6-3', title: 'Numbers', duration: '10:00', videoUrl: VIDS[7], isFree: false },
          { id: 'l6-4', title: 'Basic Phrases', duration: '14:00', videoUrl: VIDS[0], isFree: false },
        ],
        quiz: {
          id: 'q6-1',
          title: 'Spanish Basics Quiz',
          questions: [
            { id: 'qq14', question: 'How do you say "Hello" in Spanish?', options: ['Bonjour', 'Hola', 'Ciao', 'Guten Tag'], correctAnswer: 1 },
            { id: 'qq15', question: 'What is the Spanish word for "water"?', options: ['Leche', 'Jugo', 'Agua', 'Pan'], correctAnswer: 2 },
          ],
        },
      },
      {
        id: 's6-2',
        title: 'Grammar Foundations',
        lessons: [
          { id: 'l6-5', title: 'Verb Conjugation', duration: '20:00', videoUrl: VIDS[1], isFree: false },
          { id: 'l6-6', title: 'Gender & Articles', duration: '16:00', videoUrl: VIDS[2], isFree: false },
          { id: 'l6-7', title: 'Adjectives', duration: '14:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l6-8', title: 'Present Tense', duration: '18:00', videoUrl: VIDS[4], isFree: false },
        ],
      },
      {
        id: 's6-3',
        title: 'Practical Spanish',
        lessons: [
          { id: 'l6-9', title: 'Conversations', duration: '22:00', videoUrl: VIDS[5], isFree: false },
          { id: 'l6-10', title: 'Travel Spanish', duration: '18:00', videoUrl: VIDS[6], isFree: false },
          { id: 'l6-11', title: 'Restaurant & Shopping', duration: '16:00', videoUrl: VIDS[7], isFree: false },
          { id: 'l6-12', title: 'Past Tense', duration: '20:00', videoUrl: VIDS[0], isFree: false },
        ],
      },
    ],
    learningOutcomes: [
      'Hold basic conversations in Spanish',
      'Understand Spanish grammar fundamentals',
      'Build a vocabulary of 500+ words',
      'Navigate travel situations in Spanish',
    ],
    requirements: ['No prior Spanish knowledge required', 'Commitment to practice daily'],
  },
  {
    id: '7',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHByb2R1Y3Rpb24lMjBzdHVkaW98ZW58MXx8fHwxNzcyNzEyNDUxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Music Production in Logic Pro X',
    instructor: 'Jason Allen',
    instructorId: 'inst_7',
    rating: 4.5,
    students: 8920,
    duration: '32 hours',
    price: '$89',
    level: 'Intermediate',
    category: 'Music',
    status: 'published',
    description: 'Learn professional music production techniques using Logic Pro X. Create, mix, and master your own tracks.',
    curriculum: [
      {
        id: 's7-1',
        title: 'Logic Pro Basics',
        lessons: [
          { id: 'l7-1', title: 'Interface Overview', duration: '18:00', videoUrl: VIDS[6], isFree: true },
          { id: 'l7-2', title: 'MIDI Recording', duration: '20:00', videoUrl: VIDS[7], isFree: false },
          { id: 'l7-3', title: 'Audio Recording', duration: '16:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l7-4', title: 'Virtual Instruments', duration: '22:00', videoUrl: VIDS[1], isFree: false },
        ],
        quiz: {
          id: 'q7-1',
          title: 'Logic Pro Basics Quiz',
          questions: [
            { id: 'qq16', question: 'What does MIDI stand for?', options: ['Musical Instrument Digital Interface', 'Music Input Digital Integration', 'Multi-Input Digital Interface', 'None'], correctAnswer: 0 },
            { id: 'qq17', question: 'What is the purpose of a DAW?', options: ['Digital Audio Workstation - for producing music', 'Data Audio Widget - for streaming', 'Digital Audio Website', 'None of the above'], correctAnswer: 0 },
          ],
        },
      },
      {
        id: 's7-2',
        title: 'Music Production',
        lessons: [
          { id: 'l7-5', title: 'Beat Making', duration: '24:00', videoUrl: VIDS[2], isFree: false },
          { id: 'l7-6', title: 'Melody Creation', duration: '20:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l7-7', title: 'Arrangement', duration: '22:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l7-8', title: 'Sound Design', duration: '26:00', videoUrl: VIDS[5], isFree: false },
        ],
      },
      {
        id: 's7-3',
        title: 'Mixing & Mastering',
        lessons: [
          { id: 'l7-9', title: 'EQ & Compression', duration: '28:00', videoUrl: VIDS[6], isFree: false },
          { id: 'l7-10', title: 'Effects', duration: '20:00', videoUrl: VIDS[7], isFree: false },
          { id: 'l7-11', title: 'Automation', duration: '18:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l7-12', title: 'Final Mastering', duration: '22:00', videoUrl: VIDS[1], isFree: false },
        ],
      },
    ],
    learningOutcomes: [
      'Navigate Logic Pro X professionally',
      'Produce complete music tracks',
      'Mix and master your productions',
      'Create commercial-quality music',
    ],
    requirements: ['Logic Pro X software', 'Mac computer', 'Basic music theory helpful'],
  },
  {
    id: '8',
    image: 'https://images.unsplash.com/photo-1632834380561-d1e05839a33a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwc3R1ZGVudHN8ZW58MXx8fHwxNzcyNTk4MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'SAT Prep Course: Ace Your College Entrance Exam',
    instructor: 'David Lee',
    instructorId: 'inst_8',
    rating: 4.9,
    students: 24560,
    duration: '40 hours',
    price: '$119',
    level: 'All Levels',
    category: 'Test Prep',
    status: 'published',
    description: 'Comprehensive SAT preparation course with practice tests, strategies, and personalized feedback. Achieve your target score.',
    curriculum: [
      {
        id: 's8-1',
        title: 'SAT Math',
        lessons: [
          { id: 'l8-1', title: 'Algebra', duration: '22:00', videoUrl: VIDS[7], isFree: true },
          { id: 'l8-2', title: 'Geometry', duration: '20:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l8-3', title: 'Trigonometry', duration: '18:00', videoUrl: VIDS[1], isFree: false },
          { id: 'l8-4', title: 'Problem Solving', duration: '24:00', videoUrl: VIDS[2], isFree: false },
        ],
        quiz: {
          id: 'q8-1',
          title: 'SAT Math Quiz',
          questions: [
            { id: 'qq18', question: 'If 2x + 4 = 12, what is x?', options: ['2', '4', '6', '8'], correctAnswer: 1 },
            { id: 'qq19', question: 'What is the area of a circle with radius 5?', options: ['25π', '10π', '5π', '50π'], correctAnswer: 0 },
          ],
        },
      },
      {
        id: 's8-2',
        title: 'Reading & Writing',
        lessons: [
          { id: 'l8-5', title: 'Reading Comprehension', duration: '20:00', videoUrl: VIDS[3], isFree: false },
          { id: 'l8-6', title: 'Grammar Rules', duration: '18:00', videoUrl: VIDS[4], isFree: false },
          { id: 'l8-7', title: 'Essay Writing', duration: '22:00', videoUrl: VIDS[5], isFree: false },
          { id: 'l8-8', title: 'Vocabulary', duration: '16:00', videoUrl: VIDS[6], isFree: false },
        ],
      },
      {
        id: 's8-3',
        title: 'Test Strategies',
        lessons: [
          { id: 'l8-9', title: 'Time Management', duration: '14:00', videoUrl: VIDS[7], isFree: false },
          { id: 'l8-10', title: 'Question Analysis', duration: '16:00', videoUrl: VIDS[0], isFree: false },
          { id: 'l8-11', title: 'Practice Tests', duration: '60:00', videoUrl: VIDS[1], isFree: false },
          { id: 'l8-12', title: 'Score Improvement', duration: '18:00', videoUrl: VIDS[2], isFree: false },
        ],
      },
    ],
    learningOutcomes: [
      'Improve SAT score significantly',
      'Master test-taking strategies',
      'Build confidence for exam day',
      'Understand all SAT topics thoroughly',
    ],
    requirements: ['High school level knowledge', 'Commitment to practice'],
  },
];

export const categories = [
  { id: 'programming', name: 'Programming & IT', courseCount: 850 },
  { id: 'mathematics', name: 'Mathematics', courseCount: 420 },
  { id: 'business', name: 'Business & MBA', courseCount: 650 },
  { id: 'design', name: 'Design & Arts', courseCount: 380 },
  { id: 'science', name: 'Science', courseCount: 520 },
  { id: 'languages', name: 'Languages', courseCount: 290 },
  { id: 'music', name: 'Music', courseCount: 180 },
  { id: 'test-prep', name: 'Test Prep', courseCount: 340 },
];

export const coupons: Coupon[] = [
  { code: 'SAVE20', discount: 20, description: '20% off your order' },
  { code: 'NEWUSER50', discount: 50, description: '50% off for new users' },
  { code: 'LEARN10', discount: 10, description: '10% off any course' },
  { code: 'FLASH30', discount: 30, description: '30% flash sale discount' },
];

export const mockUsers: AppUser[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'student', joinDate: '2025-01-15', status: 'active', enrolledCourses: 3 },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'student', joinDate: '2025-02-10', status: 'active', enrolledCourses: 5 },
  { id: 'inst_1', name: 'Dr. Angela Yu', email: 'angela@example.com', role: 'instructor', joinDate: '2024-06-01', status: 'active', enrolledCourses: 0 },
  { id: 'inst_2', name: 'Prof. Robert Chen', email: 'robert@example.com', role: 'instructor', joinDate: '2024-07-15', status: 'active', enrolledCourses: 0 },
  { id: 'inst_3', name: 'Michael Porter', email: 'michael@example.com', role: 'instructor', joinDate: '2024-08-20', status: 'active', enrolledCourses: 0 },
  { id: 'admin_1', name: 'Admin User', email: 'admin@learnhub.com', role: 'admin', joinDate: '2024-01-01', status: 'active', enrolledCourses: 0 },
];
