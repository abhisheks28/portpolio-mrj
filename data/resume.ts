import { Project, Experience, Publication, Skill, SocialLink, Hackathon } from '@/lib/types';

export const personalInfo = {
  name: 'Manoj N',
  title: 'AI Engineer',
  tagline: 'Disciplined and technically proficient AI Engineer with a strong background in Python, machine learning, and applied AI research',
  email: 'manojraj00735@gmail.com',
  phone: '6360824751',
  location: 'Mysuru',
};

export const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/manojn-',
    icon: 'linkedin',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/Manojxn',
    icon: 'github',
  },
];

export const experience: Experience[] = [
  {
    id: 'snipe-rd',
    company: 'Snipe Tech Pvt. Ltd',
    role: 'Research and Development Intern',
    startDate: 'January 2025',
    endDate: 'May 2025',
    type: 'internship',
    description: [
      'Contributed to multiple AI research and development projects in healthcare and NLP domains under industry mentorship.',
      'Speech-to-Text Model (PTFT-SSM): Implemented a Patch-Transformer-Fusion-Transformer model with integrated S4Layer, hybrid CTC/Attention decoding, and spectrogram patch embeddings.',
      'Medical Imaging: Developed an AI-based pipeline for kidney stone detection from CT/X-ray images using STONE-NetX model.',
      'Text Summarization: Developed a hybrid AI model combining extractive and abstractive techniques for multi-source content summarization.',
    ],
  },
  {
    id: 'snipe-fullstack',
    company: 'Snipe Tech Pvt. Ltd',
    role: 'Full-Stack Developer Intern',
    startDate: 'June 2025',
    endDate: 'Present',
    type: 'internship',
    description: [
      'Developed and deployed Flask-based training management platform with multi-role system (Admin/HR/Tutor/Student).',
      'Implemented secure authentication system with SQLAlchemy ORM, role-based access control, and CSRF protection.',
      'Built interactive assessment system with MCQ quizzes, assignment tracking, and analytics dashboard.',
      'Designed responsive UI with Bootstrap and JavaScript, featuring real-time notifications and code playground.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'scribeapp',
    title: 'ScribeApp',
    shortDescription: 'AI-powered exam assistant with speech-to-text conversion',
    description: 'Full-stack AI-powered exam assistant that streamlines exam-taking',
    category: 'Web',
    technologies: ['FastAPI', 'React', 'Python', 'Whisper', 'TTS'],
    links: {
      github: 'https://github.com/Manojxn/ScribeApp',
    },
    metrics: [
      { label: 'Model', value: 'Whisper' },
      { label: 'Accessibility', value: 'Real-time TTS' },
    ],
    fullDescription:
      'ScribeApp streamlines exam-taking by converting spoken answers into text, saving responses, and managing exam submissions. Built with FastAPI and React, the system leverages advanced speech-to-text models (Whisper) and provides real-time text-to-speech feedback for accessibility. Implements robust file backup and archival, automated audio file management, and comprehensive logging.',
    steps: [
      'Set up FastAPI backend with Whisper integration',
      'Configure React frontend for audio recording',
      'Implement session management and file storage',
      'Deploy with containerization',
    ],
  },
  {
    id: 'agronomics',
    title: 'Agronomics',
    shortDescription: 'AI-powered multilingual mobile assistant for farmers',
    category: 'ML',
    technologies: ['React', 'TypeScript', 'Google Gemini', 'FastAPI', 'Firebase'],
    links: {
      live: 'https://agronomics-frontend-yyj2izjlga-el.a.run.app',
      github: 'https://github.com/Manojxn/Agronomics',
    },
    metrics: [
      { label: 'Languages', value: 'Multi-lingual' },
      { label: 'Hackathon', value: 'Google Agentic AI Day 2025' },
      { label: 'Duration', value: '30 hours' },
    ],
    fullDescription:
      'Developed during a 30-hour hackathon for Google\'s Agentic AI Day 2025. This solution empowers farmers with intelligent, accessible, and real-time agricultural knowledge. Features AI-Powered crop diagnostics utilizing Google Gemini AI, real-time market insights, weather forecasts, and government scheme information. Includes multilingual voice assistant for hands-free operation.',
    steps: [
      'Integrate Google Gemini AI for crop diagnostics',
      'Setup Google Cloud Speech-to-Text and ElevenLabs',
      'Build React frontend with TypeScript',
      'Deploy on Firebase and Google Cloud Run',
    ],
  },
  {
    id: 'text-summarizer',
    title: 'AI-Powered Multi-Source Text Summarizer',
    shortDescription: 'Web-based text summarization with NLP and deep learning',
    category: 'ML',
    technologies: ['Python', 'Flask', 'NLP', 'PyTorch', 'PDF Processing'],
    links: {
      github: 'https://github.com/Manojxn/TextSummarizer',
    },
    metrics: [
      { label: 'Input', value: 'Text, PDF, DOCX, URL, YouTube' },
      { label: 'Output', value: 'TXT, PDF, DOCX' },
    ],
    fullDescription:
      'Web-based application that summarizes large text inputs from multiple sources using NLP algorithms and deep learning models. Integrated Python-Flask backend with support for extractive and abstractive summarization, customizable output length, and exportable summaries in multiple formats.',
    steps: [
      'Setup Flask backend with NLP libraries',
      'Implement extractive and abstractive models',
      'Add support for multiple file formats',
      'Deploy with file conversion capabilities',
    ],
  },
];

export const publications: Publication[] = [
  {
    id: 'multi-disease',
    title: 'Enhanced Multi-Disease Risk Assessment Using Ensemble Learning on Standardized UCI Clinical Datasets',
    description:
      'Developed an AI-based system to predict eight major diseases using ensemble learning techniques. Integrated XGBoost and disease-specific models trained on UCI clinical datasets. Achieved high accuracy across conditions, contributing to early diagnosis and preventive healthcare.',
    link: '#',
  },
  {
    id: 'ptft-ssm',
    title: 'PTFT-SSM: Advanced Speech Recognition System for Accessibility',
    description:
      'Designed end-to-end ASR architecture for blind students examinations using Transformer-S4 hybrid modeling. Achieved 9.2% WER with 30% improvement in real-world testing. Successfully deployed real-time speech transcription system.',
    link: '#',
  },
];

export const skills: Skill[] = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'Web Technology',
    items: ['React', 'Next.js', 'FastAPI', 'Flask', 'Django', 'HTML', 'CSS', 'VITE'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'SQLAlchemy'],
  },
  {
    category: 'Machine Learning',
    items: ['PyTorch', 'Scikit-Learn', 'XGBoost', 'Keras', 'Hugging Face Transformers'],
  },
  {
    category: 'Computer Vision',
    items: ['OpenCV', 'YOLOv5', 'Object Detection', 'Image Classification'],
  },
  {
    category: 'AI & LLM',
    items: ['OpenAI API', 'NLP', 'LLM Integration', 'Google Gemini', 'Whisper'],
  },
  {
    category: 'Tools & Research',
    items: ['Literature Review', 'Model Benchmarking', 'Data Visualization', 'Git', 'Docker'],
  },
];

export const education = [
  {
    school: 'Mysore College of Engineering and Management, Mysuru',
    degree: 'Bachelor of Engineering in Computer Science and Engineering',
    year: '2021 - 2025',
    gpa: '9.13 / 10',
  },
  {
    school: 'BGS PU College, Mysuru',
    degree: 'Senior Secondary (XII), Karnataka State Board',
    year: '2021',
    percentage: '91%',
  },
];

export const certifications = [
  'AI Research and Development Internship – Snipe Tech Pvt. Ltd.',
  'Certified in Python, SQL, NoSQL, Data Analytics, Data Engineering, and Data Science',
];

export const hackathons: Hackathon[] = [
  {
    id: 'innothon-2025',
    name: 'Innothon',
    organizer: 'Hindustan College',
    year: '2025',
    place: 'Hindustan College',
    achievement: '2nd Prize',
    description: 'Built AI exam app for visually impaired students using Speech-to-Text & Text-to-Speech technologies for enhanced accessibility.',
    technologies: ['FastAPI', 'React', 'Python', 'Whisper', 'Web Accessibility'],
    links: {
      project: 'https://github.com/Manojxn/ScribeApp',
      linkedin: 'https://www.linkedin.com/posts/manojn-_googlecloud-agenticai-geminiai-ugcPost-7356023835692838913-P9QY?utm_source=share&utm_medium=member_desktop&rcm=ACoAADnZnZ0BTFaFCFiQ2FEcpl74psbHSkZBDHY',
    },
  },
  {
    id: 'google-agentic-ai',
    name: 'Google Cloud Agentic AI Day',
    organizer: 'Google',
    year: '2025',
    achievement: 'Finalist',
    description: 'Developed Agronomics, an AI farming assistant with voice-enabled regional support empowering farmers with intelligent agricultural knowledge.',
    technologies: ['React', 'TypeScript', 'Google Gemini', 'FastAPI', 'Firebase'],
    links: {
      project: 'https://agronomics-frontend-yyj2izjlga-el.a.run.app',
      linkedin: 'https://www.linkedin.com/posts/manojn-_googlecloud-agenticai-geminiai-ugcPost-7356023835692838913-P9QY?utm_source=share&utm_medium=member_desktop&rcm=ACoAADnZnZ0BTFaFCFiQ2FEcpl74psbHSkZBDHY',
    },
  },
  {
    id: 'vedantu-hackathon',
    name: 'Vedantu Hackathon',
    organizer: 'Vedantu',
    year: '2025',
    achievement: '3rd Prize',
    description: 'Created EduMate – MindDigest, an AI system that summarizes educational media into comprehensive study notes.',
    technologies: ['NLP', 'Deep Learning', 'Flask', 'React', 'PyTorch'],
  },
  {
    id: 'internship-project',
    name: 'UPL Training Platform',
    organizer: 'Snipe Tech Pvt. Ltd',
    year: '2025',
    achievement: 'Deployed Live',
    description: 'Developed and deployed Flask-based training management platform with multi-role system (Admin/HR/Tutor/Student), secure authentication, and interactive assessment system.',
    technologies: ['Flask', 'SQLAlchemy', 'JavaScript', 'Bootstrap', 'PostgreSQL'],
    links: {
      project: 'https://upltrainingpro.com/',
    },
  },
];
