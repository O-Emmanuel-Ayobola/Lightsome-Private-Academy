import { AcademicLevel, CalendarEvent, GalleryPost, PortalStudentInfo, PortalGrade, PortalAttendanceRecord, PortalFeeSegment } from './types';

export const academicLevels: AcademicLevel[] = [
  {
    code: 'kindergarten',
    title: 'Early Years (Creche & Nursery)',
    subtitle: 'Interactive Learning & Phonics',
    ageGroup: 'Ages 2 – 5',
    focusArea: 'Sensory Exploration, Motor Skills & Vital Social Foundations',
    shortDesc: 'A secure, nurturing incubator designed to pique natural curiosity, foster safety, and encourage child-led creative discoveries.',
    fullDesc: 'At LPA, our Early Development Suite utilizes the prestigious Montessori-inspired hybrid syllabus. We emphasize kinesthetic learning, linguistic play, fundamental numeracy, and emotional intelligence. In a vibrant, fully secure workspace with responsive teacher-to-student pairing, children learn to navigate sharing, spatial reasoning, and basic problem solving through elegant physical and digital workshops.',
    curriculumHighlights: [
      'Early Phonics & Vocal Articulacy Workshops',
      'Numeracy & Logic through Interactive Manipulatives',
      'Bilingual Speech Play (French & Mandarin basics)',
      'Creative Studio Arts & Fine Motor Coordination',
      'Eco-Discovery & Botanical Garden Explorations'
    ],
    facilityFocus: [
      'Cushioned Indoor Play Castle with Sensory Walls',
      'Interactive Smart Floor Projection Learning Labs',
      'Dedicated Kid-Safe Nap Suites & Nutritional Cafeteria'
    ],
    color: 'from-amber-500/10 to-amber-600/5 hover:border-brand-gold/40 border-amber-500/10 text-amber-300',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20'
  },
  {
    code: 'primary',
    title: 'Primary School (1-6)',
    subtitle: 'Math, English & Basic Sciences',
    ageGroup: 'Ages 6 – 11',
    focusArea: 'Core STEM Principles, Bilingual Literacy & Collaborative Problem Solving',
    shortDesc: 'Instilling rigorous analytical core training with dynamic sports, civic accountability, and collaborative team endeavors.',
    fullDesc: 'The Primary division at Lightsome Private Academy introduces structured critical reasoning. Utilizing a double-helix STEM and Arts curriculum, students master mathematical formulations, scientific hypotheses, and structured writing. We maintain small classroom cohorts to ensure every child is individually coached in complex subjects while building lifelong collaborative habits.',
    curriculumHighlights: [
      'Singapore Math & Logic Methodologies',
      'Experimental Laboratory Sciences (Physics & Botany basics)',
      'Dual-Language Native Immersion Pathway',
      'Introductory Block Coding & Robotics Modules',
      'Classical Music Theory (Violin, Piano, or Cello pairing)'
    ],
    facilityFocus: [
      'Makerspace Design & LEGO Engineering Arena',
      'Junior Scientific Discovery Chamber with Custom Microscopes',
      'Spacious Olympic Junior Gym & Aqua Center'
    ],
    color: 'from-emerald-500/10 to-emerald-600/5 hover:border-brand-gold/40 border-emerald-500/10 text-emerald-300',
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
  },
  {
    code: 'jss',
    title: 'Junior Secondary (JSS 1-3)',
    subtitle: 'Academic Exploration & Civics',
    ageGroup: 'Ages 11 – 14',
    focusArea: 'Diverse Analytical Specializations, Modern Civics & Digital Crafts',
    shortDesc: 'Nurturing self-authored inquiry, peer leadership, technology exploration, and real-world project portfolios.',
    fullDesc: 'The Junior Secondary Phase helps adolescent minds bridge simple learning to complex structural research. Students explore a broader array of specializations, covering digital media, algebra, structural biology, and theater arts. LPA prepares each student for high-stakes leadership, presenting annual social-engineering capstones and active community engagement portfolios.',
    curriculumHighlights: [
      'Algebra, Geometry, and Theoretical Problem Formulation',
      'Digital Design Production (UI/UX, 3D modeling, Web Basics)',
      'Debate Club & Rhetoric, Ethics & Mock Court Assemblies',
      'Organic Chemistry & Eco-Systemic Studies',
      'Elite Track and Field & Core Team Athletics'
    ],
    facilityFocus: [
      '3D-Printing Lab & Advanced Robotics Assembly Suites',
      'Sleek Multimedia Broadcast & Recording Booths',
      'Glass-walled Academic Library with 25,000+ Digital Portals'
    ],
    color: 'from-indigo-500/10 to-indigo-600/5 hover:border-brand-gold/40 border-indigo-500/10 text-indigo-300',
    badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20'
  },
  {
    code: 'ss',
    title: 'Senior Secondary (SS 1-3)',
    subtitle: 'WAEC, NECO & JAMB Prep',
    ageGroup: 'Ages 14 – 18',
    focusArea: 'AP/SAT College Trajectories, Corporate Internships & Advanced AI Research',
    shortDesc: 'A flagship academic launchpad designed to place scholars into globally elite universities through personalized mentoring.',
    fullDesc: 'At the pinnacle of LPA, Senior Secondary Scholars follow customized AP-level pathways. Our counseling office maintains direct affiliations with ivy-league schools worldwide. Students are taught and mentored by global PhD-holders, developing final-year independent research projects in Artificial Intelligence, macroeconomic business simulations, or international affairs.',
    curriculumHighlights: [
      'Advanced AP Calculus, Statistics & Linear Algebra',
      'Artificial Intelligence / Python Data Science Seminars',
      'Micro/Macroeconomics & Wall Street Simulated Portfolios',
      'College-Level Writing & Editorial Capstone Research Docs',
      'International MUN (Model United Nations) Travel Opportunities'
    ],
    facilityFocus: [
      'PhD Research Incubator & Chemistry Synthesis Hub',
      'LPA Capital Markets Lab with Real-Time Stock Monitors',
      'University-Style Lecture Hall & Advisory Center'
    ],
    color: 'from-rose-500/10 to-rose-600/5 hover:border-brand-gold/40 border-rose-500/10 text-rose-300',
    badge: 'bg-rose-500/10 text-rose-300 border-rose-500/20'
  }
];

export const calendarEvents: CalendarEvent[] = [
  {
    id: 'ev-1',
    title: 'LPA Capital Markets Advisory Panel',
    date: '2026-06-03',
    time: '14:00 - 16:30',
    category: 'academic',
    desc: 'Senior Secondary scholars brief guest VC panelists and financial directors on micro-investment modeling projects.',
    location: 'LPA Capital Markets Lab',
    urgent: true
  },
  {
    id: 'ev-2',
    title: 'Mid-Term Examinations Cycle',
    date: '2026-06-08',
    time: '08:00 - 15:00',
    category: 'exam',
    desc: 'Comprehensive assessments for JSS 1-3 and SS 1-3. Parent portals will lock grades temporarily during the tabulation.',
    location: 'Main Examination Halls',
    urgent: true
  },
  {
    id: 'ev-3',
    title: 'Summer Solstice Sports Gala',
    date: '2026-06-20',
    time: '09:00 - 17:000',
    category: 'community',
    desc: 'Annual track, swimming, and academic-decathlon tournament. All houses will wear custom dynamic standard LPA track kits.',
    location: 'Olympic Aqua & Turf Pavilion',
    urgent: false
  },
  {
    id: 'ev-4',
    title: 'Academic Term Recess Begins',
    date: '2026-06-26',
    time: '12:00 onwards',
    category: 'holiday',
    desc: 'Campus retreats for summer holidays. Offices remain open for admissions processing and Parent Account initialization.',
    location: 'All Divisions',
    urgent: false
  },
  {
    id: 'ev-5',
    title: 'Parent-Teacher Consultative Assembly',
    date: '2026-07-02',
    time: '10:00 - 18:00',
    category: 'academic',
    desc: 'One-on-one customized feedback reports regarding behavioral and qualitative score projections with department heads.',
    location: 'Interactive Lecture Chambers',
    urgent: false
  },
  {
    id: 'ev-6',
    title: 'Makerspace Robotics Hackathon',
    date: '2026-07-15',
    time: '09:00 - 18:00',
    category: 'community',
    desc: 'Primary grades team up with JSS scholars to assemble and race solar-powered robotic water vehicles.',
    location: 'Primary Makerspace Yard',
    urgent: false
  }
];

export const galleryPosts: GalleryPost[] = [
  {
    id: 'g-1',
    platform: 'instagram',
    type: 'academic',
    caption: 'Behold the future of applied tech! Our Junior Secondary scholars testing automated navigation scripts in our modern Makerspace. #STEMatLPA #CodeForTomorrow',
    likes: 421,
    comments: 29,
    date: '2 hours ago',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-2',
    platform: 'instagram',
    type: 'gallery',
    caption: 'Early Development Suite children exploring our new interactive Smart Floor. Spatial reasoning and motor control learned via immersive, safe pixel-games. 🧩✨ #PlayToLearn #LPAKindergarten',
    likes: 562,
    comments: 41,
    date: '1 day ago',
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-3',
    platform: 'facebook',
    type: 'sports',
    caption: 'Victory for the LPA Blue Crests! Our Relay Track Team bags triple Gold in the Regional Private Prep League. Congratulations to our student-athletes and coaching staff! 🏆🏃‍♂️ #GoBlueCrests #LPAExcellence',
    likes: 915,
    comments: 73,
    date: '2 days ago',
    image: 'https://images.unsplash.com/photo-1526676001074-6fe5a72af93f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-4',
    platform: 'instagram',
    type: 'community',
    caption: 'LPA Capital Markets Lab in full gear today as our senior business class presents a macroeconomic model detailing real-world carbon offset pricing matrices. Outstanding academic posture! 💼📊 #LPAScholars',
    likes: 382,
    comments: 18,
    date: '3 days ago',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-5',
    platform: 'facebook',
    type: 'academic',
    caption: 'Primary 5 Scholars conducting complex pH analysis on custom botanical samples grown directly in our climate-regulated LPA Hydroponic Farm chamber! #LPAJuniorScience',
    likes: 489,
    comments: 32,
    date: '5 days ago',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-6',
    platform: 'instagram',
    type: 'community',
    caption: 'Enthralling recital tonight! Our LPA Symphony Orchestra debuting original classical compositions written, orchestrated, and played by JSS and SS scholars in the Concert Hall. 🎻🎼 #LPAArts',
    likes: 673,
    comments: 55,
    date: '1 week ago',
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=600'
  }
];

// Seed Info for Demo Parent Portals
export const portalStudents: PortalStudentInfo[] = [
  {
    name: 'Eleanor Sterling-Lovelace',
    gradeLevel: 'Senior Secondary (SS-2)',
    admissionNo: 'LPA/2023/8892',
    attendanceRate: 98.4,
    overallGpa: '4.82 / 5.0'
  },
  {
    name: 'Julian Sterling-Lovelace',
    gradeLevel: 'Primary 4 (Grade 4B)',
    admissionNo: 'LPA/2024/9182',
    attendanceRate: 100.0,
    overallGpa: '4.70 / 5.0'
  }
];

export const studentGrades: Record<string, PortalGrade[]> = {
  'LPA/2023/8892': [
    { subject: 'AP Calculus BC', score: 96, grade: 'A+', remarks: 'Remarkable speed in parsing derivatives.' },
    { subject: 'Python & Machine Learning Foundations', score: 98, grade: 'A+', remarks: 'Outstanding final project on predictive analytics.' },
    { subject: 'Micro & Macroeconomics', score: 92, grade: 'A', remarks: 'Exceptional defense in market simulations.' },
    { subject: 'Chemical Kinetics & Spectroscopy Lab', score: 89, grade: 'B+', remarks: 'Rigorous methodology; lab reports are exhaustive.' },
    { subject: 'Global Ethics & Rhetoric', score: 94, grade: 'A', remarks: ' Eloquent participation in simulated debate panels.' }
  ],
  'LPA/2024/9182': [
    { subject: 'Singapore Mathematics 4A', score: 94, grade: 'A', remarks: 'Mastered 3D spatial geometry matrices.' },
    { subject: 'Linguistic Immersion (French)', score: 90, grade: 'A-', remarks: 'Excellent pronoun parsing; speaking fluently.' },
    { subject: 'Integrated STEAM Craft Studio', score: 98, grade: 'A+', remarks: 'Built a beautiful solar-powered irrigation prototype.' },
    { subject: 'Introductory Classical Music (Violin)', score: 85, grade: 'B', remarks: 'Steady progress on pitch, hand placement is perfect.' },
    { subject: 'Athletic Coordination & Water Polo', score: 100, grade: 'A+', remarks: 'Demonstrates fantastic leadership and team values.' }
  ]
};

export const studentAttendance: Record<string, PortalAttendanceRecord[]> = {
  'LPA/2023/8892': [
    { date: '2026-05-22', status: 'Present', notes: 'Arrived early; active panel participant' },
    { date: '2026-05-21', status: 'Present', notes: 'Arrived early' },
    { date: '2026-05-20', status: 'Late', notes: 'Arrived 6m late due to transit block' },
    { date: '2026-05-19', status: 'Present', notes: 'Present' },
    { date: '2026-05-18', status: 'Present', notes: 'Present' }
  ],
  'LPA/2024/9182': [
    { date: '2026-05-22', status: 'Present', notes: 'Present; outstanding collaboration in crafts' },
    { date: '2026-05-21', status: 'Present', notes: 'Present' },
    { date: '2026-05-20', status: 'Present', notes: 'Present' },
    { date: '2026-05-19', status: 'Present', notes: 'Present' },
    { date: '2026-05-18', status: 'Present', notes: 'Present' }
  ]
};

export const studentFees: Record<string, PortalFeeSegment[]> = {
  'LPA/2023/8892': [
    { title: 'AP Matriculation & Exam Fees', amount: 350, dueDate: '2026-06-15', status: 'paid' },
    { title: 'Capital Markets Terminal Licensing Fee', amount: 120, dueDate: '2026-06-15', status: 'paid' },
    { title: 'Summer Academic Term Tuition (SS-2)', amount: 4800, dueDate: '2026-05-01', status: 'paid' },
    { title: 'Model United Nations Travel Insurance (Boston Expedition)', amount: 450, dueDate: '2026-06-05', status: 'pending' }
  ],
  'LPA/2024/9182': [
    { title: 'Primary STEAM Kit Pack (Grade 4)', amount: 180, dueDate: '2026-06-15', status: 'paid' },
    { title: 'Summer Academic Term Tuition (Grade 4)', amount: 4200, dueDate: '2026-05-01', status: 'paid' },
    { title: 'Olympic Junior Aquatics Uniform & Kit', amount: 110, dueDate: '2026-06-20', status: 'pending' }
  ]
};
