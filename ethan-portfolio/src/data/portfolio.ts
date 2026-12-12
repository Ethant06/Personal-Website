// src/data/portfolio.ts

export const portfolio = {

  experience: [
    {
      id: "eat-together",
      role: "Software Engineer",
      organization: "Eat Together",
      location: "Seattle, WA",
      startDate: "November 2026",
      endDate: "Present"
    },

    {
      id: "husky-coding-project",
      role: "Backend Software Developer",
      organization: "UW Husky Coding Project",
      location: "Seattle, WA",
      startDate: "September 2026",
      endDate: "Present"
    },

    {
      id: "uw-advancement",
      role: "IT Student Assistant",
      organization: "University of Washington Advancement",
      location: "Seattle, WA",
      startDate: "August 2026",
      endDate: "Present"
    },

    {
      id: "bagheri-lab",
      role: "Research Software Developer",
      organization: "Bagheri Lab",
      institution: "University of Washington",
      location: "Seattle, WA",
      startDate: "May 2025",
      endDate: "May 2026"
    },

    {
      id: "ipd",
      role: "IT Student Assistant",
      organization: "Institute for Protein Design @ University of Washington",
      location: "Seattle, WA",
      startDate: "June 2025",
      endDate: "October 2025"
    },

    {
      id: "fwps",
      role: "IT Intern",
      organization: "FWPS",
      location: "Federal Way, WA",
      startDate: "June 2024",
      endDate: "August 2024"
    },

    {
      id: "tutoring",
      role: "Calculus Tutor",
      organization: "Highline College",
      location: "Des Moines, WA",
      startDate: "October 2023",
      endDate: "June 2024"
    }
  ],

  projects: [
    {
      id: "pathwise-uw",
      title: "PathWise - DubHacks Winning Project",
      year: "2026",

      description:
        "A full-stack safe-navigation mobile app in React Native and FastAPI that computes optimal nighttime walking routes across UW using spatial and safety open-source data. Interviewed by UW Purple. Currently building V2 and soon collaborating with UW-IT engineers to integrate a RAG pipeline into the user app with UW's AI agent, designing a privacy-filtering backend gateway to deliver campus transportation services and safety guidance for students.",

      technologies: [
        "Python",
        "TypeScript",
        "JavaScript",
        "React Native",
        "Expo",
        "FastAPI",
        "Alembic",
        "PostgreSQL",
        "Pydantic",
        "OpenStreetMap",
        "OSMnx",
        "SQLAlchemy",
        "Figma",
        "MCP",
        "pgrouting",
      ],

      github: "https://github.com/Ethant06/PathWise",
      image: "/pathwise-thumbnail.png",
      imageWidth: 1920,
      imageHeight: 1080,

      featured: true,
    },

    {
      id: "knowledge-base",
      title: "RAG-Powered Research Knowledge App w/ Chrome Extension",
      year: "2026",

      description:
        "A full-stack research assistant for saving documents, asking questions over personal knowledge, and interacting with webpages through a Chrome extension.",

      technologies: [
        "Python",
        "Next.js",
        "React",
        "TypeScript",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "OpenAI",
        "Chrome Extension",
        "Tailwind CSS",
        "Pydantic",
        "SQLAlchemy",
        "HTML/CSS/JavaScript",
        "CI/CD",
        "shadcn-ui",
      ],

      github: "https://github.com/Ethant06/AI-Assistant-Chrome-Extension",
      image: "/pagepilot-library-cover.png",
      imageWidth: 1440,
      imageHeight: 810,

      featured: true,
    },

    {
      id: "biomedical-cnn",
      title: "Biomedical Image Classification",
      year: "2025",

      description:
        "CNN-based image classification experiments investigating limited-data biomedical datasets with different augmentation techniques.",

      technologies: [
        "Python",
        "PyTorch",
        "torchvision",
        "NumPy",
        "scikit-learn",
        "matplotlib",
        "Docker"
      ],

      github: "https://github.com/Ethant06/Cell-Classification",
      image: "/research.jpg",
      imageWidth: 1280,
      imageHeight: 1024,

      featured: false,
    },
  ],

  life: {
    collections: [
      {
        id: "photography",
        title: "Photography",
        featured: true,
        description:
          "I like to travel around the Pacific Northwest to take pictures and enjoy Washington's landscapes",
        photos: [
          {
            src: "/photography.jpeg",
            width: 4284,
            height: 5712,
            alt: "Ethan photographing a grassy field under a blue sky",
          },
        ],
      },

      {
        id: "swimming",
        title: "Swimming",
        featured: false,
        description:
          "I swam competitively through high school and reached Washington State Championship finals in the 100 fly.",
        photos: [
          {
            src: "/swimming.jpg",
            width: 1536,
            height: 1024,
            alt: "Ethan swimming butterfly in a competitive pool",
          },
        ],
      },

      {
        id: "hiking",
        title: "Hiking",
        featured: false,
        description:
          "I like hiking around the mountains and lakes of the Pacific Northwest whenever I can get outside.",
        photos: [
          {
            src: "/hiking.jpeg",
            width: 4032,
            height: 3024,
            alt: "Ethan at an alpine lake in the Pacific Northwest",
          },
        ],
      },
    ],
  },
} as const