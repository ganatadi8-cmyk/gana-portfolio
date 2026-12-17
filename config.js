// =============================================================================
// PORTFOLIO CONTENT CONFIGURATION
// Edit your resume settings, projects, skills, experience, and achievements
// below without touching any layout or styling code.
// =============================================================================

// -----------------------------------------------------------------------------
// 1. RESUME CONFIGURATION
// To add: put resume.pdf in /public and set RESUME_ENABLED = true.
// To delete: set RESUME_ENABLED = false or delete the file.
// -----------------------------------------------------------------------------
const RESUME_ENABLED = true;
const RESUME_PATH = "/resume.pdf";
const RESUME_FILENAME = "Ganapathi_Tadi_Resume.pdf";

// -----------------------------------------------------------------------------
// 2. PROJECTS
// Set liveUrl to a deployment URL to show a "Live demo ↗" link beside
// "View repository ↗". Leave liveUrl as "" to hide the live demo link.
// -----------------------------------------------------------------------------
const PROJECTS = [
  {
    featured: true,
    eyebrow: "01 / WEB APPLICATION",
    title: "Smart Study Hub",
    description:
      "A centralized academic web application that helps engineering students discover learning resources, previous papers and notes in one place.",
    tags: ["Academic resources", "Web development", "Student tools"],
    repoUrl: "https://github.com/ganatadi8-cmyk/smart-study-hub",
    liveUrl: ""
  },
  {
    eyebrow: "WEB APPLICATION / JOURNALING",
    title: "Daily Diary",
    description:
      "A personal journal with account isolation, multilingual AI writing assistance and durable PostgreSQL storage.",
    tags: ["Neon PostgreSQL", "Gemini", "Authentication"],
    repoUrl: "https://github.com/ganatadi8-cmyk/diary",
    liveUrl: ""
  },
  {
    eyebrow: "MACHINE LEARNING",
    title: "House Price Predictor",
    description:
      "A machine learning project exploring how property information can be used to estimate house prices.",
    tags: ["Python", "Prediction", "Data"],
    repoUrl: "https://github.com/ganatadi8-cmyk/ml-house-price-predictor",
    liveUrl: ""
  },
  {
    eyebrow: "RESUME TOOLS",
    title: "CV AI Resume",
    description:
      "An AI-assisted resume builder that helps users generate and refine professional resume content.",
    tags: ["AI", "Career tools"],
    repoUrl: "https://github.com/ganatadi8-cmyk/cv-ai-resume",
    liveUrl: ""
  },
  {
    eyebrow: "STUDENT DATA",
    title: "Student Performance Intelligence",
    description:
      "A dashboard that analyses student performance data and presents academic insights through charts and summaries.",
    tags: ["Dashboard", "Academic insights"],
    repoUrl:
      "https://github.com/ganatadi8-cmyk/student-performance-intelligence-dashboard",
    liveUrl: ""
  }
];

// -----------------------------------------------------------------------------
// 3. SKILLS (3-card layout)
// -----------------------------------------------------------------------------
const SKILLS = [
  {
    index: "[ 01 ]",
    title: "Full-stack development",
    description:
      "Building web applications across the front end and back end, with a focus on practical user experiences.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MERN stack",
      "Flask",
      "REST APIs",
      "Gemini API / AI integration"
    ]
  },
  {
    index: "[ 02 ]",
    title: "Programming & data",
    description:
      "Writing structured code, designing APIs and working with application databases.",
    tags: [
      "Java",
      "Python",
      "OOP",
      "SQL",
      "PostgreSQL (Neon)",
      "Firebase",
      "SQLite",
      "Machine Learning basics",
      "Pandas",
      "scikit-learn"
    ]
  },
  {
    index: "[ 03 ]",
    title: "Problem-solving",
    description:
      "Practising algorithms and collaborating on functional prototypes under hackathon deadlines.",
    tags: [
      "Data structures",
      "Competitive programming",
      "Git / GitHub",
      "Prototyping"
    ]
  }
];

// -----------------------------------------------------------------------------
// 4. EXPERIENCE (CVCORP & future roles)
// Add 2-3 bullet strings in `description`, or leave `description: []` to hide.
// -----------------------------------------------------------------------------
const EXPERIENCE = [
  {
    period: "MAY — JUNE 2026",
    role: "Intern · CVCORP",
    location: "Hyderabad · 6 weeks",
    description: [
      "Built an AI-powered Resume Analyzer using Python, FastAPI, React.js, SQL, and PyMuPDF.",
      "Collaborated with a 4-member team to integrate PDF parsing, backend APIs, and the frontend dashboard.",
      "Result: Shipped a functional full-stack prototype and strengthened practical skills in Python full-stack development and team collaboration."
    ]
  }
];

// -----------------------------------------------------------------------------
// 5. ACHIEVEMENTS (optional — leave empty [] to hide the section)
// Example entry:
// {
//   category: "HACKATHON",
//   title: "Smart India Hackathon Finalist",
//   detail: "Built a prototype web platform in 36 hours."
// }
// -----------------------------------------------------------------------------
const ACHIEVEMENTS = [];
