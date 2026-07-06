import createSvgPlaceholder from '@/utils/createSvgPlaceholder';

export const projectFilters = ['All', 'React', 'JavaScript', 'Node.js', 'AI', 'Full Stack'];

export const projects = [
  {
    title: 'Am-Ghareeb Transportation System',
    category: 'Full Stack',
    description:
      'A full-stack transportation routing and station management system built during ITI training.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: ['Interactive maps', 'Route search', 'Admin dashboard'],
    liveUrl: 'https://am-ghareeb.cc/',
    githubUrl: 'https://github.com/mahmoud112001/ITI-Am-Ghareeb',
    image: createSvgPlaceholder('Am-Ghareeb', '#2563eb', '#7c3aed'),
  },
  {
    title: 'Sign Language Interpreter',
    category: 'AI',
    description:
      'Graduation project using computer vision in a web app to support real-time gesture recognition.',
    technologies: ['Python', 'Computer Vision', 'Web App'],
    features: ['Real-time recognition', 'Gesture interpretation', 'Communication support'],
    liveUrl: 'https://github.com/darw1sh/nodejs-log-fullstack-system',
    githubUrl: 'https://github.com/darw1sh/nodejs-log-fullstack-system',
    image: createSvgPlaceholder('Sign Language Interpreter', '#0ea5e9', '#2563eb'),
  },
  {
    title: 'NodeJS Log Fullstack System',
    category: 'Node.js',
    description:
      'A full-stack Node.js application for collecting, managing, and monitoring system logs.',
    technologies: ['Node.js', 'Express', 'MongoDB'],
    features: ['Log collection', 'Monitoring dashboard', 'Structured backend'],
    liveUrl: 'https://github.com/darw1sh/Student-Management-System',
    githubUrl: 'https://github.com/darw1sh/Student-Management-System',
    image: createSvgPlaceholder('NodeJS Log System', '#7c3aed', '#0ea5e9'),
  },
  {
    title: 'Student Management System',
    category: 'Node.js',
    description:
      'A Node.js system for managing student data with CRUD functionality and clean backend structure.',
    technologies: ['Node.js', 'Express', 'JavaScript'],
    features: ['CRUD operations', 'Student records', 'Backend architecture'],
    liveUrl: 'https://github.com/darw1sh/ITI-JS-Hangman-Project',
    githubUrl: 'https://github.com/darw1sh/ITI-JS-Hangman-Project',
    image: createSvgPlaceholder('Student Management', '#2563eb', '#06b6d4'),
  },
  {
    title: 'ITI JavaScript Hangman',
    category: 'JavaScript',
    description:
      'A browser-based Hangman game created with JavaScript, interactive UI, and game logic.',
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    features: ['Interactive UI', 'Game state', 'Browser gameplay'],
    liveUrl: 'https://github.com/darw1sh',
    githubUrl: 'https://github.com/darw1sh',
    image: createSvgPlaceholder('JavaScript Hangman', '#0f766e', '#2563eb'),
  },
  {
    title: 'Portfolio Website',
    category: 'Full Stack',
    description:
      'A responsive personal portfolio presenting CV data, projects, skills, and resume access.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    features: ['Responsive pages', 'Animated sections', 'Resume preview'],
    liveUrl: 'https://github.com/darw1sh',
    githubUrl: 'https://github.com/darw1sh',
    image: createSvgPlaceholder('Portfolio Website', '#7c3aed', '#0f766e'),
  },
];
