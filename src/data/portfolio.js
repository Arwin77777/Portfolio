export const profile = {
  name: 'Arwin Sekar',
  firstName: 'Arwin',
  role: 'Full Stack Developer',
  roleSub: 'AI/ML Enthusiast',
  tagline:
    'I build scalable web products and ship AI-powered tools that solve real problems.',
  location: 'Coimbatore, India',
  availability: 'Open to new opportunities',
  email: 'arwinsekar213@gmail.com',
  linkedin: 'https://linkedin.com/in/Arwin',
  github: 'https://github.com/Arwin',
}

export const about = {
  education: {
    degree: 'B.Tech, Artificial Intelligence and Data Science',
    school: 'Sri Krishna College of Engineering and Technology, Coimbatore',
    period: '2021 – 2025',
    detail: 'CGPA 8.52 / 10',
  },
  current: {
    role: 'Full Stack Developer',
    company: 'Logbase Technologies',
    location: 'Coimbatore',
    period: 'June 2024 – Present',
  },
  narrative: [
    "I'm a full stack developer who likes owning problems end to end — from the pixel a merchant clicks to the cloud service that answers it. At Logbase I co-build Dibs, a Shopify preorder app, and the internal tooling that keeps our customer success team fast.",
    'My background is in AI and Data Science, so I reach for applied ML when it genuinely helps: LLM fine-tuning, recommendation systems, computer vision. What I enjoy most is turning ambiguous problems into shipped, tested features.',
  ],
  stats: [
    { value: '2+', label: 'Years shipping in production' },
    { value: '8.52', label: 'CGPA — B.Tech AI & DS' },
    { value: '85%', label: 'Faster lead investigation, tool I built' },
    { value: '3', label: 'Hackathon & ML program honors' },
  ],
}

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Logbase Technologies',
    location: 'Coimbatore, India',
    period: 'June 2024 – Present',
    stack: ['React', 'Remix', 'Node.js', 'GraphQL', 'AWS', 'DynamoDB'],
    points: [
      {
        text: 'Co-built Dibs, a Shopify preorder app, shipping features from storefront UI to cloud backend services — streamlining merchant preorder setup and checkout workflows.',
        highlight: 'Dibs, a Shopify preorder app',
      },
      {
        text: 'Built an internal customer success tool with automated unit and integration test suites, cutting lead investigation time from 10–15 minutes to under 2 minutes.',
        highlight: 'from 10–15 minutes to under 2 minutes',
      },
      {
        text: 'Built a Chrome extension using Claude Code that auto-detects store elements and CSS selectors for instant widget placement, removing manual selector lookup entirely.',
        highlight: 'auto-detects store elements and CSS selectors',
      },
    ],
  },
]

export const projects = [
  {
    title: 'Cloud-Native E-Commerce Platform',
    kicker: 'Full Stack · System Design',
    description:
      'A production-style e-commerce system with REST APIs for catalog, auth, cart, and orders — plus a collaborative-filtering recommendation engine and an automated test framework that verifies API contracts.',
    metrics: [
      { value: 'REST', label: 'Catalog · Auth · Cart · Orders' },
      { value: 'CF', label: 'Recommendation engine' },
      { value: 'CI', label: 'Automated contract tests' },
    ],
    tags: ['ReactJS', 'Spring Boot', 'PostgreSQL', 'REST API', 'JUnit'],
    github: 'https://github.com/Arwin',
    icon: 'layers',
  },
  {
    title: 'AI-Powered Content Generation',
    kicker: 'LLM Fine-tuning · Product',
    description:
      "A personalized content generator fine-tuned on Llama 7B to replicate a user's tone and style across 10+ content types, exposed through a WhatsApp bot with built-in feedback loops.",
    metrics: [
      { value: '60%', label: 'Less iteration time' },
      { value: '98%', label: 'Uptime under load' },
      { value: '10+', label: 'Content types' },
    ],
    tags: ['Llama 7B', 'LoRA Fine-tuning', 'Python', 'WhatsApp API'],
    github: 'https://github.com/Arwin',
    icon: 'brain',
  },
  {
    title: 'Lip Reading System',
    kicker: 'Deep Learning · Computer Vision',
    description:
      'A Conv3D-BiLSTM model trained with CTC loss that transcribes speech from silent video of lip movements, deployed as an interactive Streamlit app.',
    metrics: [
      { value: '85%+', label: 'Word-level accuracy' },
      { value: '<300ms', label: 'Inference latency' },
      { value: 'CTC', label: 'Conv3D-BiLSTM' },
    ],
    tags: ['TensorFlow', 'Keras', 'OpenCV', 'Streamlit'],
    github: 'https://github.com/Arwin',
    icon: 'scan',
  },
]

export const skills = [
  {
    category: 'Languages',
    icon: 'code',
    items: ['Java', 'Python', 'SQL', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Frameworks & Libraries',
    icon: 'layers',
    items: ['ReactJS', 'RemixJS', 'NodeJS', 'ExpressJS', 'Spring', 'GraphQL', 'Mongoose'],
  },
  {
    category: 'Databases',
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'MongoDB'],
  },
  {
    category: 'Data Science & AI',
    icon: 'brain',
    items: ['Machine Learning', 'Deep Learning', 'LLMs', 'Tableau'],
  },
  {
    category: 'Tools & Platforms',
    icon: 'wrench',
    items: ['Git', 'AWS', 'Postman', 'Webpack'],
  },
]

export const achievements = [
  {
    title: '1st Prize — Vision AI Hackathon',
    org: 'Sri Krishna College of Engineering and Technology',
    icon: 'trophy',
    note: 'Won first place building a computer-vision solution under hackathon constraints.',
  },
  {
    title: 'Finalist — National-Level Hackathon',
    org: 'IIT Jodhpur',
    icon: 'medal',
    note: 'Reached the national finals against teams from across India.',
  },
  {
    title: 'Selected Participant — Amazon ML Summer School',
    org: 'Amazon',
    icon: 'rocket',
    note: 'Selected for Amazon’s competitive ML program covering applied machine learning.',
  },
]

export const navLinks = [
  { label: 'About', href: '#about', num: '01' },
  { label: 'Experience', href: '#experience', num: '02' },
  { label: 'Projects', href: '#projects', num: '03' },
  { label: 'Skills', href: '#skills', num: '04' },
  { label: 'Achievements', href: '#achievements', num: '05' },
  { label: 'Contact', href: '#contact', num: '06' },
]
