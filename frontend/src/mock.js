export const personalInfo = {
  name: "Priyesh Singh",
  title: "AI/ML Developer | Full-Stack Engineer",
  tagline: "Technology Enthusiast",
  email: "priyesh.code@gmail.com",
  phone: "+91 XXXXX XXXXX",
  location: "India",
  github: "https://github.com/priyesh-11",
  linkedin: "https://linkedin.com/in/priyesh-code",
  twitter: "https://twitter.com/priyesh",
  instagram: "https://instagram.com/priyesh",
  about: [
    "I'm a 20-year-old tech enthusiast passionate about AI/ML, full-stack development, and creating impactful digital experiences. With a strong foundation in modern web technologies and machine learning, I build scalable applications that solve real-world problems.",
    "My journey in tech started with curiosity about how things work behind the scenes. Today, I specialize in building intelligent applications that leverage cutting-edge AI models and modern web frameworks to deliver seamless user experiences.",
    "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community. I believe in continuous learning and staying at the forefront of technological innovation."
  ],
  softSkills: [
    "Problem Solving",
    "Team Collaboration",
    "Quick Learner",
    "Creative Thinking",
    "Communication",
    "Time Management"
  ],
  interests: [
    { name: "Open Source", icon: "Code" },
    { name: "AI Research", icon: "Brain" },
    { name: "Tech Blogging", icon: "PenTool" },
    { name: "Photography", icon: "Camera" }
  ],
  heroImage: "https://images.unsplash.com/photo-1485740112426-0c2549fa8c86",
  profileImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a"
};

export const skills = [
  {
    category: "Frontend",
    technologies: [
      { name: "React", icon: "Component" },
      { name: "Next.js", icon: "Triangle" },
      { name: "TypeScript", icon: "FileCode2" },
      { name: "Tailwind CSS", icon: "Palette" },
      { name: "HTML", icon: "FileText" },
      { name: "CSS", icon: "Paintbrush" },
      { name: "JavaScript", icon: "Code2" }
    ]
  },
  {
    category: "Backend",
    technologies: [
      { name: "Node.js", icon: "Server" },
      { name: "Python", icon: "Code" },
      { name: "Django", icon: "Layers" },
      { name: "Flask", icon: "Flame" },
      { name: "RESTful APIs", icon: "Globe" },
      { name: "GraphQL", icon: "Network" }
    ]
  },
  {
    category: "Tools & Technologies",
    technologies: [
      { name: "Git", icon: "GitBranch" },
      { name: "Docker", icon: "Container" },
      { name: "VS Code", icon: "Terminal" },
      { name: "Figma", icon: "Figma" },
      { name: "Firebase", icon: "Flame" },
      { name: "Supabase", icon: "Zap" },
      { name: "PostgreSQL", icon: "Database" }
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "AI-Powered Recipe App",
    description: "Smart recipe recommendation system using machine learning",
    category: "AI/ML",
    image: "https://images.unsplash.com/photo-1758411898049-4de9588be514",
    technologies: ["Python", "TensorFlow", "React", "FastAPI", "MongoDB"],
    fullDescription: "An intelligent recipe recommendation system that uses machine learning to suggest personalized recipes based on user preferences, dietary restrictions, and available ingredients.",
    problemStatement: "Finding recipes that match dietary preferences and available ingredients is time-consuming and often results in food waste.",
    role: "Full-Stack Developer & ML Engineer",
    features: [
      "AI-powered recipe recommendations",
      "Ingredient-based search",
      "Dietary preference filtering",
      "Nutrition analysis",
      "Step-by-step cooking instructions"
    ],
    github: "https://github.com/priyesh-11/ai-recipe-app",
    demo: "https://ai-recipe-demo.vercel.app"
  },
  {
    id: 2,
    title: "Portfolio Website Builder",
    description: "No-code platform for creating professional portfolio websites",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1665470909939-959569b20021",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    fullDescription: "A comprehensive no-code platform that empowers users to create stunning portfolio websites without writing a single line of code. Features drag-and-drop interface and real-time preview.",
    problemStatement: "Many professionals lack coding skills but need professional portfolio websites to showcase their work effectively.",
    role: "Lead Full-Stack Developer",
    features: [
      "Drag-and-drop interface",
      "Pre-built templates",
      "Real-time preview",
      "Custom domain support",
      "Analytics dashboard"
    ],
    github: "https://github.com/priyesh-11/portfolio-builder",
    demo: "https://portfolio-builder-demo.vercel.app"
  },
  {
    id: 3,
    title: "Task Management Dashboard",
    description: "Collaborative project management tool with real-time updates",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1575388902449-6bca946ad549",
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WebSocket"],
    fullDescription: "A powerful task management dashboard that enables teams to collaborate effectively with real-time updates, task assignments, and progress tracking.",
    problemStatement: "Teams struggle with scattered task management tools that don't provide real-time collaboration and visibility.",
    role: "Frontend Developer",
    features: [
      "Real-time collaboration",
      "Kanban boards",
      "Task assignments",
      "Progress tracking",
      "Team analytics"
    ],
    github: "https://github.com/priyesh-11/task-dashboard",
    demo: "https://task-dashboard-demo.vercel.app"
  },
  {
    id: 4,
    title: "E-commerce Platform",
    description: "Modern e-commerce solution with AI-powered product recommendations",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1591381287254-b3349c60bf9b",
    technologies: ["React", "Django", "PostgreSQL", "Stripe", "Redis"],
    fullDescription: "A feature-rich e-commerce platform with AI-powered product recommendations, seamless checkout experience, and comprehensive admin dashboard.",
    problemStatement: "Traditional e-commerce platforms lack personalization and have complex checkout processes that lead to cart abandonment.",
    role: "Full-Stack Developer",
    features: [
      "AI product recommendations",
      "One-click checkout",
      "Inventory management",
      "Order tracking",
      "Admin analytics"
    ],
    github: "https://github.com/priyesh-11/ecommerce-platform",
    demo: "https://ecommerce-demo.vercel.app"
  },
  {
    id: 5,
    title: "Video Editing Automation Tool",
    description: "AI-powered video editing automation for content creators",
    category: "AI/ML",
    image: "https://images.unsplash.com/photo-1759256243611-502772ac391b",
    technologies: ["Python", "OpenCV", "FFmpeg", "React", "FastAPI"],
    fullDescription: "An intelligent video editing automation tool that uses AI to automatically edit raw footage, add transitions, and optimize content for social media platforms.",
    problemStatement: "Content creators spend hours manually editing videos, making it difficult to maintain consistent upload schedules.",
    role: "ML Engineer & Backend Developer",
    features: [
      "Automated video editing",
      "Smart scene detection",
      "Auto-captions generation",
      "Social media optimization",
      "Batch processing"
    ],
    github: "https://github.com/priyesh-11/video-automation",
    demo: "https://video-automation-demo.vercel.app"
  }
];

export const experience = [
  {
    id: 1,
    type: "work",
    company: "Tech Innovators Inc.",
    role: "Full-Stack Developer",
    date: "Jan 2024 - Present",
    logo: "💼",
    description: [
      "Developed scalable web applications using React, Node.js, and MongoDB",
      "Implemented AI-powered features using TensorFlow and OpenAI APIs",
      "Collaborated with cross-functional teams to deliver projects on time"
    ]
  },
  {
    id: 2,
    type: "work",
    company: "StartupXYZ",
    role: "Junior Developer",
    date: "Jun 2023 - Dec 2023",
    logo: "🚀",
    description: [
      "Built responsive web interfaces using React and Tailwind CSS",
      "Integrated third-party APIs and payment gateways",
      "Participated in code reviews and agile development processes"
    ]
  },
  {
    id: 3,
    type: "education",
    company: "XYZ University",
    role: "Bachelor of Technology in Computer Science",
    date: "2021 - 2025",
    logo: "🎓",
    description: [
      "Specialized in Artificial Intelligence and Machine Learning",
      "Led university tech club and organized hackathons",
      "Maintained 8.5+ CGPA throughout the program"
    ]
  },
  {
    id: 4,
    type: "education",
    company: "ABC High School",
    role: "Senior Secondary Education",
    date: "2019 - 2021",
    logo: "📚",
    description: [
      "Focused on Mathematics and Computer Science",
      "Participated in coding competitions and science fairs",
      "Achieved 95% in board examinations"
    ]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    role: "Professor, XYZ University",
    company: "XYZ University",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
    testimonial: "Priyesh is an exceptional student with a deep understanding of AI/ML concepts. His ability to apply theoretical knowledge to real-world problems is impressive. He consistently delivered high-quality projects and was a valuable member of our tech club."
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Senior Product Manager",
    company: "Tech Innovators Inc.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    testimonial: "Working with Priyesh has been a pleasure. He brings creative solutions to complex problems and communicates effectively with both technical and non-technical team members. His full-stack expertise significantly accelerated our product development."
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "CTO",
    company: "StartupXYZ",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    testimonial: "Priyesh joined our team as a junior developer but quickly proved his capabilities. His eagerness to learn and adapt to new technologies made him an invaluable asset. I highly recommend him for any development role."
  }
];
