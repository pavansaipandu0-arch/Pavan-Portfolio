import type { PortfolioData } from '../types/portfolio';

/**
 * CENTRAL PORTFOLIO CONFIGURATION
 * -------------------------------
 * Edit this file manually to update any text, skills, projects, work items,
 * profile photo path, resume PDF path, email, phone number, or social links
 * without changing component code.
 */
export const portfolioData: PortfolioData = {
  personal: {
    fullName: 'PAVAN KADALI',
    brandName: 'PS Webworks',
    greeting: "Hi, I'm PAVAN KADALI",
    roleHeadline: 'Creative Developer | AI Enthusiast | Aspiring Full-Stack Developer',
    heroDescription:
      'Aspiring Full-Stack Developer skilled in Python and modern web technologies, passionate about building responsive, user-friendly web applications and AI-powered solutions. Currently pursuing a Diploma at KIET Group of Institutions and Technology, with a focus on hands-on projects, continuous learning, and solving real-world problems through technology.',
    education: 'Pursuing Diploma',
    institution: 'KIET Group of Institutions and Technology',
    experienceStatus: 'Fresher',
    // Replace with your actual HD photograph path (e.g., '/images/profile.jpg')
    profileImage: '/images/profile-placeholder.svg',
    profileImageAlt: 'Portrait of Kadali Pavan Sai',
    availabilityLabel: 'Fresher • Open to Opportunities & Freelance Collaborations',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Credentials' },
    { id: 'industries', label: 'Industries' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: 'About Me',
    heading: 'Creating useful digital experiences through thoughtful development.',
    summaryParagraphs: [
      'm KADALI PAVAN SAI, a Diploma student at KIET Group of Institutions and Technology with a genuine passion for building modern web applications and exploring new technologies.',
      'I work on my development journey through my personal brand, PS Webworks, where I focus on creating clean, responsive, and user-friendly digital experiences. My primary interests include frontend development with React.js and TypeScript, backend development using Python and FastAPI, and exploring the possibilities of Artificial Intelligence and Machine Learning.',
      'I enjoy turning ideas into working projects and learning something new with every challenge. One of my projects, CityPlus-AI, reflects my interest in combining modern web development with practical AI-powered features.',
      'As a fresher, I am looking forward to starting my professional journey, contributing to real-world projects, learning from experienced developers, and growing into a skilled Full-Stack Developer.',
    ],
    highlights: [
      { label: 'Full Name', value: 'KADALI PAVAN SAI' },
      { label: 'Education', value: 'Pursuing Diploma' },
      { label: 'Institution', value: 'KIET Group of Institutions and Technology' },
      { label: 'Experience', value: 'Fresher (No prior employment)' },
      { label: 'Personal Brand', value: 'PS Webworks' },
      { label: 'Focus Areas', value: 'Web Development, Python,Java, ML & AI Tools' },
    ],
  },

  skills: {
    eyebrow: 'Technical Skills',
    heading: 'Technologies I work with and actively build in.',
    subtitle:
      'Focused on foundational web engineering, structured backend logic, and modern AI tools — honestly presented without inflated metrics.',
    categories: ['Frontend', 'Backend', 'AI & Technology'],
    items: [
      {
        name: 'HTML',
        category: 'Frontend',
        description: 'Semantic document structure, accessible markup, and SEO-friendly page architecture.',
      },
      {
        name: 'CSS',
        category: 'Frontend',
        description: 'Responsive layouts, Flexbox & Grid systems, custom properties, and clean visual styling.',
      },
      {
        name: 'JavaScript',
        category: 'Frontend',
        description: 'Interactive DOM logic, asynchronous workflows, and modern ES6+ application patterns.',
      },
      {
        name: 'React.js',
        category: 'Frontend',
        description: 'Modular component architecture, state management, and responsive user interfaces.',
        accent: true,
      },
      {
        name: 'TypeScript',
        category: 'Frontend',
        description: 'Type-safe frontend codebases, structured interfaces, and maintainable scaling.',
        accent: true,
      },
      {
        name: 'Python',
        category: 'Backend',
        description: 'Clean scripting, backend logic, data processing, and AI/ML integration workflows.',
        accent: true,
      },
      {
        name: 'FastAPI',
        category: 'Backend',
        description: 'Structured Python API endpoints, request validation, and fast backend services.',
      },
      {
        name: 'Java',
        category: 'Backend',
        description: 'Object-oriented programming fundamentals and core software development concepts.',
      },
      {
        name: 'Next.js',
        category: 'Backend',
        description: 'Modern React full-stack framework concepts, routing, and structured web applications.',
      },
      {
        name: 'Machine Learning',
        category: 'AI & Technology',
        description: 'Exploring predictive models, data workflows, and practical ML integration.',
        accent: true,
      },
      {
        name: 'AI Tools',
        category: 'AI & Technology',
        description: 'Leveraging modern AI tools and workflows to build smarter software experiences.',
        accent: true,
      },
    ],
  },

  projects: {
    eyebrow: 'Featured Projects',
    heading: 'Selected software & AI engineering work.',
    subtitle:
      'Click any project card to view complete architecture notes, features, and technology details.',
    items: [
      {
        id: 'cityplus-ai',
        name: 'CityPlus-AI',
        tagline: 'Smart City Intelligence & Urban Risk Monitoring Platform',
        image: '/images/Screenshot 2026-12-23 113533.png',
        imageAlt: 'CityPlus-AI application interface preview',
        description:
          'I built CityPulse-AI to explore how technology can make urban monitoring smarter. It brings together live weather data, interactive maps, traffic insights, and environmental monitoring to help identify potential city risks and support better decision-making.',
        developmentInfo:
          'I independently designed and developed CityPulse-AI using React.js, Next.js, and TypeScript. I integrated external APIs for live weather data, implemented interactive GIS maps, and built dashboard modules for urban monitoring and analytics. This project helped me gain practical experience in frontend development, API integration, and building data-driven web applications.',
        technologies: ['React.js', 'TypeScript', 'next.js', 'Python', 'RestAPIs.', 'leaflet', 'maptiler', 'Openstreetmap', 'Open-meteo', 'NASA FIRMS', 'Machine Learning', 'AI Tools'],
        features: [
          'Urban Operations Dashboard: Displays monitored zones, active incidents, CCTV status, and high-risk areas.',
          'Live Weather Monitoring: Integrates Open-Meteo weather data to display temperature, rainfall, humidity, and wind conditions.',
          'Interactive GIS Maps: Uses mapping technologies to visualize city locations and geographical information.',
          'Satellite Monitoring: Integrates NASA FIRMS data for satellite-based thermal hotspot information.',
          'Traffic Intelligence: Presents traffic conditions and congestion indicators using demonstration data.',
          'Environmental Risk Analysis: Displays air quality and waterlogging-related indicators.',
        ],
        githubUrl: 'https://github.com/pavansaipandu0-arch/CityPlus-AI',
        liveDemoUrl: 'https://cityplus-ai.vercel.app/',
        featured: true,
        status: 'Personal Project',
      },
    ],
  },

  certificates: {
    eyebrow: 'Certificates',
    heading: 'Credentials & certifications on the way.',
    subtitle:
      'I do not have published certificates yet — I am actively learning and working toward verified certifications. They will be showcased here as soon as completed.',
    // Add your real certificates here once earned, e.g.:
    // { id: 'cert-1', title: '...', issuer: '...', issueDate: '2026', credentialUrl: 'https://...' }
    items: [],
    upcomingTracks: [
      {
        id: 'track-web',
        trackLabel: 'Track 01',
        title: 'Web Development',
        description:
          'Building structured frontend mastery across HTML, CSS, JavaScript, React.js, and TypeScript.',
      },
      {
        id: 'track-python',
        trackLabel: 'Track 02',
        title: 'Python & FastAPI',
        description:
          'Strengthening backend development, API architecture, and clean Python programming fundamentals.',
      },
      {
        id: 'track-ai',
        trackLabel: 'Track 03',
        title: 'AI & Machine Learning',
        description:
          'Exploring practical machine learning workflows and modern AI tools for real-world projects.',
      },
    ],
  },

  process: {
    eyebrow: 'Development Process',
    heading: 'How I take an idea from concept to implementation.',
    subtitle:
      'A structured seven-step workflow I follow for personal projects and PS Webworks builds.',
    steps: [
      {
        stepNumber: '01',
        title: 'Understanding the requirements',
        description:
          'Clarifying the core problem, target users, functional goals, and technical constraints before writing code.',
      },
      {
        stepNumber: '02',
        title: 'Planning the project',
        description:
          'Breaking features into milestones, defining folder structure, data models, and choosing the right stack.',
      },
      {
        stepNumber: '03',
        title: 'Designing the UI/UX',
        description:
          'Crafting clean layouts, typographic hierarchy, color contrast, and responsive component patterns.',
      },
      {
        stepNumber: '04',
        title: 'Frontend development',
        description:
          'Building modular, accessible, and responsive interfaces using HTML, CSS, JavaScript, React.js, and TypeScript.',
      },
      {
        stepNumber: '05',
        title: 'Backend development',
        description:
          'Structuring reliable application logic, APIs, and AI/ML integrations using Python and FastAPI.',
      },
      {
        stepNumber: '06',
        title: 'Testing and debugging',
        description:
          'Verifying responsiveness across screen sizes, validating user flows, and resolving edge cases.',
      },
      {
        stepNumber: '07',
        title: 'Final implementation',
        description:
          'Polishing performance, accessibility, and code organization for clean delivery and maintainability.',
      },
    ],
  },

  industries: {
    eyebrow: 'Areas of Interest',
    heading: 'Industries & domains I aim to contribute to.',
    subtitle:
      'Exploring opportunities where modern web engineering meets intelligent, user-focused software.',
    items: [
      {
        id: 'web-development',
        title: 'Web Development',
        description:
          'Creating fast, responsive, and well-structured web applications with clean frontend architecture.',
        iconName: 'globe',
      },
      {
        id: 'artificial-intelligence',
        title: 'Artificial Intelligence',
        description:
          'Building practical interfaces and workflows powered by modern AI tools and intelligent automation.',
        iconName: 'brain',
      },
      {
        id: 'machine-learning',
        title: 'Machine Learning',
        description:
          'Studying data-driven models and learning how ML integrates into everyday web applications.',
        iconName: 'cpu',
      },
      {
        id: 'software-development',
        title: 'Software Development',
        description:
          'Writing maintainable, readable code across frontend and backend stacks with strong engineering discipline.',
        iconName: 'code',
      },
      {
        id: 'digital-solutions',
        title: 'Digital Solutions',
        description:
          'Crafting purpose-built websites and digital tools for individuals and growing ideas via PS Webworks.',
        iconName: 'layers',
      },
    ],
  },

  educationAndExperience: {
    eyebrow: 'Education & Experience',
    heading: 'Academic foundation & current career stage.',
    subtitle:
      'Transparent overview of my current education and status as a fresher entering the software industry.',
    education: {
      status: 'Currently Studying',
      degree: 'Pursuing Diploma',
      institution: 'KIET Group of Institutions and Technology',
      description:
        'Building core technical foundations in engineering alongside self-driven practice in React.js, TypeScript, Python, FastAPI, Machine Learning, and AI tools.',
    },
    experience: {
      status: 'Career Stage',
      headline: 'Fresher',
      description:
        'No professional work experience currently. Actively building personal projects such as CityPlus-AI, strengthening full-stack fundamentals, and seeking entry-level opportunities, internships, and freelance web projects under PS Webworks.',
    },
  },

  resume: {
    eyebrow: 'Curriculum Vitae',
    heading: 'Download my resume.',
    description:
      'View and download a concise overview of my education, technical stack, personal project CityPlus-AI, and PS Webworks initiative. You can replace the PDF file at any time in public/resume/.',
    filePath: '/resume/Kadali_Pavan_Sai_Resume.pdf',
    fileName: 'Kadali_Pavan_Sai_Resume.pdf',
    highlights: [
      'Pursuing Diploma at KIET Group of Institutions and Technology',
      'Fresher — Ready for internships, entry-level roles & web projects',
      'Frontend: React.js, TypeScript, HTML, CSS, JavaScript',
      'Backend & AI: Python, FastAPI, Machine Learning, AI Tools',
    ],
  },

  contact: {
    eyebrow: 'Contact Me',
    heading: "Let's connect and build something meaningful.",
    subtitle:
      'Reach out for entry-level opportunities, collaborations, or web development inquiries through PS Webworks.',
    brandName: 'PS Webworks',
    email: 'pavankadali.web@gmail.com',
    phone: '+917093444064',
    locationNote: 'KIET Group of Institutions and Technology • Available for remote & local collaboration',
    socialLinks: [
      { platform: 'github', label: 'GitHub', url: 'https://github.com/pavansaipandu0-arch' },
      { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/pavan-sai-kadali-a89a78399/' },
    ],
  },

  footer: {
    tagline: 'Creative Developer • AI Enthusiast • PS Webworks',
    copyrightOwner: 'PAVAN SAI KADALI',
    legal: [
      {
        id: 'privacy',
        title: 'Privacy Policy',
        lastUpdated: '2026',
        paragraphs: [
          'This personal portfolio website for Kadali Pavan Sai (PS Webworks) is a purely frontend static application and does not store personal visitor data on any external server or database.',
          'Any details entered into the contact form (such as your name, email address, phone number, or message) are processed strictly in your browser to validate your input and help you prepare or copy your inquiry.',
          'No tracking cookies, third-party advertising pixels, or automated analytics profiles are collected by this portfolio.',
        ],
      },
      {
        id: 'security',
        title: 'Security',
        lastUpdated: '2026',
        paragraphs: [
          'This portfolio is built with modern TypeScript and React best practices, avoiding unsafe HTML injection and unnecessary third-party scripts.',
          'External links, when provided, open safely in a new browser tab with rel="noopener noreferrer" protection.',
          'Because no backend or database is attached to this site, no visitor credentials or sensitive records are persisted.',
        ],
      },
      {
        id: 'terms',
        title: 'Terms and Conditions',
        lastUpdated: '2026',
        paragraphs: [
          'All content, project descriptions, and branding presented on this website belong to Kadali Pavan Sai and PS Webworks unless otherwise noted.',
          'Project showcases such as CityPlus-AI and related technical studies are presented for portfolio, educational, and professional evaluation purposes.',
          'By using the contact form or downloading the resume PDF, you agree to use the provided information solely for legitimate communication, recruitment, or project collaboration.',
        ],
      },
    ],
  },
};
