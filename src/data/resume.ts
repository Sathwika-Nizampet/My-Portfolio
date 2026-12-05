export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  category: string;
  tagline: string;
  problemStatement: string;
  solution: string;
  contribution: string;
  keyFeatures: string[];
  technologies: string[];
  visualTheme: 'telemetry' | 'vision' | 'finance';
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    focus: 'Core' | 'Applied' | 'Proficient';
    note: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  type: 'Internship' | 'Research';
  role: string;
  organization: string;
  domain: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  score: string;
  period: string;
  location: string;
  level: string;
}

export interface CertificationGroup {
  issuer: string;
  accent: 'gold' | 'blue' | 'taupe';
  items: string[];
}

export const RESUME_DATA = {
  profile: {
    name: 'Nizampet Sathwika',
    firstName: 'Nizampet',
    lastName: 'Sathwika',
    monogram: 'NS',
    headlineRole: 'AI/ML Engineer & Software Developer',
    subRole: 'Software Developer | AI/ML Engineer | Python · Java',
    graduationYear: '2027',
    location: 'Hyderabad, India',
    availability: 'Open to AI/ML & Software Engineering Internships · Class of 2027',
    summary:
      'Computer Science (AI & ML) undergraduate graduating in 2027 with hands-on experience in Python, Java, SQL, software development, machine learning, and AI applications. Experienced in building and deploying projects using Git, GitHub, React, Streamlit, TensorFlow, and OpenCV, grounded in problem-solving, object-oriented programming, data structures, and clean maintainable code.',
    aboutStory: [
      'My path into computing started with a strong analytical foundation—achieving 100.0% in my Secondary Board in Kamareddy and 90.0% in Intermediate MPC in Karimnagar—before specializing in Computer Science & Engineering (AI & ML) at Malla Reddy Engineering College for Women in Hyderabad.',
      'Across academic research and hands-on engineering, I bridge machine learning theory with real-world software: building real-time OpenCV and TensorFlow computer vision pipelines, designing ML-backed financial dashboards with Scikit-learn and Streamlit, and integrating Python API analytics into React interfaces.',
      'Beyond coursework, I completed a Web Development Internship at Codsoft and presented my research paper, "Predictive Career Path Analysis Using Machine Learning and Skill Analytics," at ICISD’26, SRM Institute of Science and Technology, Chennai.',
    ],
    contact: {
      phone: '+91-9182551145',
      email: 'sathwikagoud26@gmail.com',
      linkedin: 'https://www.linkedin.com/in/sathwika-nizampet/',
      linkedinLabel: 'linkedin.com/in/sathwika-nizampet',
      github: 'https://github.com/Sathwika-Nizampet',
      githubLabel: 'github.com/Sathwika-Nizampet',
      resumePath: '/Resume_2026.pdf',
    },
    codingProfiles: [
      {
        platform: 'LeetCode',
        handle: 'Nizampet-Sathwika',
        url: 'https://leetcode.com/u/Nizampet-Sathwika/',
        focus: 'DSA & Algorithmic Problem Solving',
      },
      {
        platform: 'CodeChef',
        handle: 'mrecw23rh1a66m9',
        url: 'https://www.codechef.com/users/mrecw23rh1a66m9',
        focus: 'Competitive Python & Data Structures',
      },
    ],
    softSkills: [
      'Problem Solving',
      'Analytical Thinking',
      'Team Collaboration',
      'Adaptability',
      'Communication',
      'Self-Motivated Learning',
    ],
  },

  orbitalPillars: [
    {
      id: 'ai-dl',
      label: 'AI & Deep Learning',
      detail: 'TensorFlow, PyTorch, Keras, Neural Architectures & Applied Inference',
      angle: 0,
    },
    {
      id: 'cv-nlp',
      label: 'Vision & GenAI',
      detail: 'OpenCV Real-Time Video, NLP, LangChain & LLM Applications',
      angle: 90,
    },
    {
      id: 'swe-web',
      label: 'Full-Stack Software',
      detail: 'React, Flask, Streamlit, Python, Java & Clean Architecture',
      angle: 180,
    },
    {
      id: 'cloud-dsa',
      label: 'DSA & Cloud DevOps',
      detail: 'Data Structures, OOP, SQL, Docker, AWS & GitHub Actions',
      angle: 270,
    },
  ],

  skillGroups: [
    {
      id: 'languages',
      index: '01',
      title: 'Programming Languages',
      subtitle: 'Multi-paradigm fluency across systems, ML pipelines, web interfaces, and relational querying.',
      skills: [
        { name: 'Python', focus: 'Core', note: 'AI/ML pipelines, OpenCV, GitHub API & Flask backends' },
        { name: 'Java', focus: 'Core', note: 'Object-oriented systems, DSA & structured engineering' },
        { name: 'JavaScript', focus: 'Applied', note: 'Interactive web applications & React frontend logic' },
        { name: 'SQL', focus: 'Applied', note: 'Relational modeling & structured data querying' },
        { name: 'C#', focus: 'Proficient', note: 'Strongly-typed object-oriented programming' },
        { name: 'C', focus: 'Proficient', note: 'Foundational memory & algorithmic logic' },
      ],
    },
    {
      id: 'ai-ml',
      index: '02',
      title: 'AI & Machine Learning',
      subtitle: 'Designing intelligent models spanning predictive analytics, vision, language, and generative workflows.',
      skills: [
        { name: 'Machine Learning', focus: 'Core', note: 'Predictive modeling, pattern analysis & evaluation' },
        { name: 'Deep Learning', focus: 'Core', note: 'Neural classification & real-time inference pipelines' },
        { name: 'Computer Vision', focus: 'Core', note: 'Real-time facial detection & expression recognition' },
        { name: 'NLP', focus: 'Applied', note: 'Natural language understanding & text processing' },
        { name: 'Generative AI', focus: 'Applied', note: 'Prompt engineering & generative model principles' },
        { name: 'LLM Applications', focus: 'Applied', note: 'Orchestrated reasoning & LangChain workflows' },
      ],
    },
    {
      id: 'frameworks',
      index: '03',
      title: 'Frameworks and Libraries',
      subtitle: 'Production-oriented AI toolkits paired with interactive web and data visualization frameworks.',
      skills: [
        { name: 'TensorFlow', focus: 'Core', note: 'Deep learning models for vision & behavioral analytics' },
        { name: 'Scikit-learn', focus: 'Core', note: 'Statistical ML pipelines & personalized finance insights' },
        { name: 'OpenCV', focus: 'Core', note: 'Live webcam frame capture & multi-face processing' },
        { name: 'PyTorch', focus: 'Applied', note: 'Flexible neural network experimentation' },
        { name: 'Keras', focus: 'Applied', note: 'Rapid deep learning model prototyping' },
        { name: 'LangChain', focus: 'Applied', note: 'Structured LLM application pipelines' },
        { name: 'React', focus: 'Core', note: 'Interactive frontend interfaces & visual dashboards' },
        { name: 'Streamlit', focus: 'Core', note: 'Interactive ML & financial health score dashboards' },
        { name: 'Flask', focus: 'Applied', note: 'Lightweight Python backend services & APIs' },
      ],
    },
    {
      id: 'databases-tools',
      index: '04',
      title: 'Databases and Tools',
      subtitle: 'Version control, containerization, cloud deployment, and notebook environments for reproducible delivery.',
      skills: [
        { name: 'Git', focus: 'Core', note: 'Branching workflows & collaborative version history' },
        { name: 'GitHub', focus: 'Core', note: 'Repository management & GitHub API integration' },
        { name: 'Docker', focus: 'Applied', note: 'Consistent environment packaging & containerization' },
        { name: 'AWS', focus: 'Applied', note: 'Cloud infrastructure & deployment foundations' },
        { name: 'GitHub Actions', focus: 'Applied', note: 'Automated CI/CD workflows' },
        { name: 'Cloud Deployment', focus: 'Applied', note: 'Shipping accessible web & ML applications' },
        { name: 'VS Code', focus: 'Core', note: 'Primary software development workspace' },
        { name: 'Jupyter Notebook', focus: 'Core', note: 'Exploratory ML analysis & visualization' },
        { name: 'Google Colab', focus: 'Core', note: 'Cloud GPU model training & experimentation' },
      ],
    },
    {
      id: 'swe',
      index: '05',
      title: 'Software Development',
      subtitle: 'Computer science fundamentals and UI craftsmanship focused on clean, maintainable, debuggable code.',
      skills: [
        { name: 'Data Structures & Algorithms', focus: 'Core', note: 'Algorithmic efficiency across LeetCode & CodeChef' },
        { name: 'Object-Oriented Programming', focus: 'Core', note: 'Modular, extensible software architecture' },
        { name: 'Problem Solving', focus: 'Core', note: 'Systematic decomposition of complex tasks' },
        { name: 'Software Development', focus: 'Core', note: 'Structured implementation, testing & debugging' },
        { name: 'HTML', focus: 'Applied', note: 'Semantic web markup & accessibility' },
        { name: 'CSS', focus: 'Applied', note: 'Responsive layouts & UI/UX styling' },
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'student-engagement-detection',
      index: 'PROJECT 01',
      title: 'Student Engagement Detection System',
      year: '2026',
      category: 'Real-Time Computer Vision · Deep Learning',
      tagline:
        'Live multi-student facial expression and engagement classification pipeline powered by OpenCV and TensorFlow.',
      problemStatement:
        'In large classrooms and remote learning sessions, manually gauging real-time attentiveness and emotional engagement across multiple students simultaneously is unreliable and difficult to scale.',
      solution:
        'Developed a real-time computer vision application that captures live webcam streams, isolates individual student faces, and runs deep-learning facial expression inference to surface engagement states instantaneously.',
      contribution:
        'Architected the end-to-end real-time video processing pipeline in Python using OpenCV, integrated multi-face detection, and connected TensorFlow deep-learning classification for continuous frame-by-frame model inference.',
      keyFeatures: [
        'Real-time webcam video stream ingestion and frame preprocessing',
        'Simultaneous multi-student face detection in live environments',
        'Deep-learning-based facial expression and engagement state classification',
        'Low-latency inference pipeline uniting OpenCV and TensorFlow',
      ],
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning', 'Computer Vision'],
      visualTheme: 'vision',
    },
    {
      id: 'ai-genz-finance-tracker',
      index: 'PROJECT 02',
      title: 'AI Gen-Z Finance Tracker',
      year: '2026',
      category: 'Applied Machine Learning · Interactive Analytics',
      tagline:
        'Intelligent personal finance companion turning everyday expense streams into financial health scores and personalized budgeting insights.',
      problemStatement:
        'Students and early-career earners frequently track expenses passively without understanding underlying spending patterns or receiving tailored guidance to improve financial habits.',
      solution:
        'Built an interactive machine-learning finance application that processes real-time expenses, analyzes behavioral spending patterns with TensorFlow and Scikit-learn, and renders personalized budgeting insights inside a Streamlit dashboard.',
      contribution:
        'Implemented the ML-driven financial pattern analysis models, engineered real-time expense tracking workflows, and designed the interactive Streamlit dashboard displaying financial health scores and spending insights.',
      keyFeatures: [
        'Real-time expense tracking and categorized spending intake',
        'Machine-learning-based financial behavior and pattern analysis',
        'Personalized budgeting recommendations generated from user data',
        'Interactive Streamlit dashboard featuring financial health scores',
      ],
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Streamlit', 'Machine Learning'],
      visualTheme: 'finance',
    },
    {
      id: 'github-developer-analytics',
      index: 'PROJECT 03',
      title: 'GitHub Developer Analytics',
      year: '2025',
      category: 'API Data Engineering · Full-Stack Visualization',
      tagline:
        'Full-stack developer telemetry platform transforming GitHub API repository, commit, and pull request signals into interactive productivity reports.',
      problemStatement:
        'Raw repository logs, commit histories, and pull request timelines across projects are fragmented, making it hard for developers to synthesize clear, actionable productivity insights.',
      solution:
        'Created a developer analytics application using Python and the GitHub API to ingest and process repository metadata, coding activity, and pull requests, paired with an interactive React visualization frontend.',
      contribution:
        'Built the Python backend ingestion and transformation logic against the GitHub API to compute structured productivity reports, and integrated the processed analytics seamlessly into a React-based user interface.',
      keyFeatures: [
        'Automated repository, coding activity, and pull request data retrieval via GitHub API',
        'Backend Python data processing pipeline for structured productivity reports',
        'Actionable developer activity summaries across repositories',
        'Interactive React-based interface for exploring visual analytics',
      ],
      technologies: ['Python', 'GitHub API', 'React', 'Data Processing', 'REST APIs'],
      visualTheme: 'telemetry',
    },
  ] satisfies ProjectItem[],

  experiences: [
    {
      id: 'icisd-research',
      type: 'Research',
      role: 'Research Paper Presenter — ICISD’26',
      organization: 'SRM Institute of Science and Technology, Chennai',
      domain: '“Predictive Career Path Analysis Using Machine Learning and Skill Analytics”',
      period: '2026',
      location: 'Chennai, India',
      highlights: [
        'Presented original research on applying machine learning models and skill analytics to predictive career path modeling at ICISD’26.',
        'Bridged data-driven skill mapping with practical career guidance frameworks for technical learners.',
      ],
      tags: ['Machine Learning', 'Skill Analytics', 'Academic Research', 'ICISD’26'],
    },
    {
      id: 'codsoft-intern',
      type: 'Internship',
      role: 'Web Development Intern',
      organization: 'Codsoft',
      domain: 'Web-based Application Development',
      period: 'Feb 2025 – Mar 2025',
      location: 'Remote',
      highlights: [
        'Developed responsive web applications including a personal portfolio website and an interactive calculator using HTML, CSS, and JavaScript.',
        'Implemented core application functionality and user interactions while adhering to structured development and debugging practices.',
        'Strengthened software engineering fundamentals through hands-on implementation, systematic testing, debugging, and UI/UX refinements.',
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive UI/UX', 'Testing & Debugging'],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: 'btech',
      institution: 'Malla Reddy Engineering College for Women',
      degree: 'Bachelor of Technology in Computer Science Engineering (AI & ML)',
      score: 'CGPA: 8.77 / 10.0',
      period: 'Aug 2023 – May 2027',
      location: 'Hyderabad, India',
      level: 'Undergraduate Degree',
    },
    {
      id: 'intermediate',
      institution: 'Alphores Junior College',
      degree: 'Intermediate (MPC — Mathematics, Physics, Chemistry)',
      score: '90.0%',
      period: 'Jul 2021 – Jul 2023',
      location: 'Karimnagar, India',
      level: 'Higher Secondary',
    },
    {
      id: 'school',
      institution: 'Jeevadhan High School',
      degree: 'Telangana State Board (SSC)',
      score: '100.0%',
      period: '2021',
      location: 'Kamareddy, India',
      level: 'Secondary Education',
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      issuer: 'Infosys Springboard',
      accent: 'gold',
      items: [
        'Artificial Intelligence Primer',
        'Principles of Generative AI',
        'OpenAI GPT-3 for Developers',
        'Deep Learning for Developers',
        'Computer Vision 101',
        'NLP',
      ],
    },
    {
      issuer: 'CodeChef',
      accent: 'blue',
      items: [
        'Problem Solving in Python',
        'Practice Python',
        'Learn Python Programming',
        'Stacks and Queues',
      ],
    },
    {
      issuer: 'Cisco',
      accent: 'taupe',
      items: ['Python Essentials', 'JavaScript Essentials'],
    },
    {
      issuer: 'TimesPRO',
      accent: 'gold',
      items: ['Machine Learning'],
    },
  ] satisfies CertificationGroup[],
};
