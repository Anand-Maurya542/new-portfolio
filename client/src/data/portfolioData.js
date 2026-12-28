

export const profile = {
  name: 'Anand Kumar Maurya',
  status: '🟢 Open to SDE Internships',
  eyebrow: 'MCA Student · MNNIT Allahabad',
  subline:
    'Building scalable web applications, solving algorithmic challenges, and continuously learning modern technologies.',
  resumePath: `${import.meta.env.BASE_URL}assets/Resume-Anand.pdf`,
  resumeDownloadName: 'Anand-Kumar-Maurya-Resume.pdf',
  photo: `${import.meta.env.BASE_URL}assets/photoAnand.jpg`,
  stat: { number: '1000+', label: 'DSA Problems Solved' },
}

export const codingProfiles = [
  {
    name: 'LeetCode',
    handle: '@anandLC',
    url: 'https://leetcode.com/u/anandLC/',
    icon: 'fa-solid fa-code',
  },
  {
    name: 'Codeforces',
    handle: '@anandCF',
    url: 'https://codeforces.com/profile/anandCF',
    icon: 'fa-solid fa-trophy',
  },
]

export const socials = [
  { icon: 'fab fa-github', url: 'https://github.com/Anand-Maurya542' },
  { icon: 'fab fa-linkedin', url: 'https://www.linkedin.com/in/anand-maurya542' },
]

export const about = {
  paragraphs: [
    "Hi! I'm Anand Kumar Maurya, a postgraduate student currently pursuing my Master of Computer Applications at Motilal Nehru National Institute of Technology (MNNIT), Allahabad — one of India's premier technical institutions.",
    'I hail from Lucknow, the city of nawabs in Uttar Pradesh. I am passionate about technology, problem solving, and building meaningful digital experiences through web development and coding.',
    'My journey in computer science has taken me from Delhi University for my undergraduate studies to MNNIT Allahabad for my masters, shaping me into a well-rounded developer with a love for learning.',
  ],
  details: [
    { icon: '📍', label: 'Hometown', value: 'Lucknow, Uttar Pradesh' },
    { icon: '🎓', label: 'Current Degree', value: 'Master of Computer Applications' },
    { icon: '🏛️', label: 'Institution', value: 'Motilal Nehru National Institute of Technology, Allahabad' },
    { icon: '💻', label: 'Focus Area', value: 'Web Development & Coding' },
  ],
}

export const education = [
  {
    year: '2025 – Present',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Motilal Nehru National Institute of Technology (MNNIT), Allahabad',
    grade: 'CPI: 9.0',
  },
  {
    year: '2021 – 2024',
    degree: 'B.Sc. (Hons.) Computer Science',
    institution: 'University of Delhi, New Delhi',
    grade: 'CGPA: 8.86',
  },
  {
    year: '2019 – 2021',
    degree: 'Class XII (CBSE)',
    institution: 'St Anthony Public School, Lucknow',
    grade: 'Percentage: 96.2%',
  },
  {
    year: '2017 – 2019',
    degree: 'Class X (CBSE)',
    institution: 'St Anthony Public School, Lucknow',
    grade: 'Percentage: 95.4%',
  },
]

export const skillCategories = [
  {
    title: 'Core',
    description:
      'Strong computer science fundamentals with C, C++, and 800+ problems solved across LeetCode and Codeforces.',
    tags: [
      { icon: 'fa-solid fa-bolt', label: 'DSA' },
      { icon: 'fa-solid fa-database', label: 'DBMS' },
      { icon: 'fa-solid fa-cube', label: 'OOPS' },
      { icon: 'fa-solid fa-microchip', label: 'Operating System' },
      { icon: 'fa-solid fa-network-wired', label: 'Computer Networks' },
    ],
  },
  {
    title: 'Stack',
    description:
      'Building full-stack web applications with the MERN stack, REST APIs, authentication, and responsive UIs.',
    tags: [
      { icon: 'fa-solid fa-layer-group', label: 'MERN' },
      { icon: 'devicon-mongodb-plain', label: 'MongoDB' },
      { icon: 'devicon-express-original', label: 'Express.js' },
      { icon: 'devicon-react-original', label: 'React.js' },
      { icon: 'devicon-nodejs-plain', label: 'Node.js' },
      { icon: 'devicon-javascript-plain', label: 'JavaScript' },
      { icon: 'devicon-tailwindcss-original', label: 'Tailwind CSS' },
    ],
  },
  {
    title: 'AI',
    description:
      'Engineering grounded LLM workflows, tool-calling agents, MCP servers, and multi-source RAG pipelines with verified citations.',
    tags: [
      { icon: 'fa-solid fa-magnifying-glass', label: 'RAG' },
      { icon: 'fa-solid fa-link', label: 'LangChain' },
      { icon: 'fa-solid fa-diagram-project', label: 'LangGraph' },
      { icon: 'fa-solid fa-plug', label: 'MCP / FastMCP' },
      { icon: 'fa-solid fa-wrench', label: 'Tool Calling' },
      { icon: 'fa-solid fa-server', label: 'Ollama' },
      { icon: 'fa-solid fa-robot', label: 'OpenAI SDK' },
      { icon: 'fa-solid fa-vector-square', label: 'pgvector' },
      { icon: 'fa-solid fa-wand-magic-sparkles', label: 'Gemini API' },
      { icon: 'devicon-python-plain', label: 'Python' },
    ],
  },
]

export const projects = [
  // {
    //   title: 'Streamify',
    //   date: 'May 2026 - June 2026',
    //   tech: 'React • Node.js • MongoDB • JWT • TanStack Query',
    //   description:
    //     'Full-stack language exchange platform connecting users based on native and target languages.',
    //   highlights: [
      //     'JWT Authentication & Protected Routes',
      //     'Friend Request System',
      //     'Real-time Chat & Video Calling',
      //     'TanStack Query State Management',
      //   ],
      //   liveUrl: 'https://streamify-rtw5.onrender.com/',
      //   codeUrl: 'https://github.com/Anand-Maurya542/Streamify',
      // },
      {
        title: 'RagQuest',
        date: 'Nov 2026 - Dec 2026',
        tech: 'Python • LangGraph • Streamlit • pgvector • PostgreSQL • Gemini API',
        description:
        'Built a five-source RAG investigation assistant (MWI Intelligence) that answers business, financial, compliance, security, and infrastructure queries across documents, SQL tables, logs, emails, and Slack threads with verified inline citations.',
        highlights: [
          'Implemented five-source retrieval across pgvector docs, SQLite/PostgreSQL tables, logs, emails, and Slack threads',
          'Built regex-verified inline citations with clickable source-evidence modals grouped by source type',
          'Engineered read-only SQL guardrails (sqlparse validation, allowlisted tables) and prompt-injection isolation',
          'Added LRU embedding caching, 30-min TTL answer caching, configurable PII redaction, and persistent SQLite chat history',
          'Developed a Streamlit workspace with multi-turn follow-ups, PDF/DOCX/TXT/MD uploads, and Markdown export',
        ],
        codeUrl: 'https://github.com/Anand-Maurya542/RagQuest',
      },
      {
        title: 'AI Assistant',
        date: 'Dec 2026',
        tech: 'Python • OpenAI SDK • Ollama • FastMCP • NumPy • RAG',
        description:
          'Built a streaming CLI AI assistant with chained tool calling, custom from-scratch RAG retrieval, FastMCP tool servers, and persistent chat memory for grounded knowledge-base and general queries.',
        highlights: [
          'Implemented streaming OpenAI-compatible chat completions with multi-step chained tool calling (up to 5 rounds)',
          'Built a custom RAG pipeline from scratch with section chunking, embeddings, NumPy cosine similarity, and JSON vector storage',
          'Created FastMCP servers (utility, weather, knowledge base) exposing modular tools over the Model Context Protocol',
          'Added atomic JSON chat persistence with /new, /chats, and /resume commands for safe conversation recovery',
          'Enforced grounded knowledge-base answers with inline source citations and explicit fallback when evidence is missing',
        ],
        codeUrl: 'https://github.com/Anand-Maurya542/ai-assistant',
      },
      {
        title: 'DrawRush IO',
        date: 'Jan 2026 - Feb 2026',
        tech: 'Next.js • Socket.io • Express.js • Tailwind CSS',
        description:
          'Built a real-time multiplayer drawing game supporting simultaneous players with synchronized canvases, live chat, and room-based gameplay.',
        highlights: [
          'Implemented real-time canvas drawing synchronization across connected players',
          'Built Socket.io-powered multiplayer rooms with live player join/leave state',
          'Integrated in-room live chat for real-time player communication',
          'Built the room-based frontend and gameplay flow using Next.js and Tailwind CSS',
        ],
        liveUrl: 'https://drawrush-io.vercel.app/',
        codeUrl: 'https://github.com/ShubhVaish1703/drawrush.io',
      },
    ]
    
    export const hobbies = {
      items: [
        { emoji: '🏏', label: 'Cricket' },
    { emoji: '⚽', label: 'Sports' },
    { emoji: '💻', label: 'Coding' },
    { emoji: '🌐', label: 'Web Development' },
    { emoji: '📖', label: 'Tech Exploration' },
  ],
  note: "Cricket isn't just a game for me — it's a lesson in teamwork, strategy, and perseverance. The same values that make a great cricketer make a great developer.",
}

export const contact = {
  intro:
    "I'm always open to connecting with fellow students, developers, and anyone passionate about technology. Feel free to reach out!",
  email: 'anandmaurya542@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/anand-maurya542',
  githubUrl: 'https://github.com/Anand-Maurya542',
  githubHandle: 'Anand-Maurya542',
  badges: ['📍 Lucknow, UP', '🎓 MCA Student', '💡 Open to Intern'],
}
