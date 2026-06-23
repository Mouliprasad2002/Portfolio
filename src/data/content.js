export const profile = {
  name: "Mouli Prasad Jogi",
  role: "AI/ML Engineer",
  rolesCycle: [
    "AI/ML Engineer",
    "GenAI Specialist",
    "RAG & LLM Builder",
    "AI Prototyper",
  ],
  location: "Hyderabad, Telangana, India",
  email: "mouliprasad2002@gmail.com",
  phone: "+91-9704492430",
  links: {
    linkedin: "https://www.linkedin.com/in/mouli-prasad-j-a7b1571ba/",
    github: "https://github.com/Mouliprasad2002",
    tableau: "https://public.tableau.com/app/profile/mouli.prasad.j/vizzes",
    resume: "/Mouli_Prasad_Jogi_Resume.docx",
  },
  tagline:
    "I build Generative AI systems — chatbots, RAG pipelines, and agentic workflows — and turn rough ideas into working prototypes fast.",
};

export const stats = [
  { label: "Years building GenAI systems", value: "1.5+" },
  { label: "ML / DL projects shipped", value: "6+" },
  { label: "CGPA · M.Tech (VIT)", value: "8.48" },
  { label: "Certifications earned", value: "4" },
];

export const skills = [
  {
    group: "GenAI / LLM",
    items: ["LangChain", "LangGraph", "RAG", "Prompt Engineering", "OpenAI API", "HuggingFace"],
  },
  {
    group: "ML / DL",
    items: ["Scikit-learn", "TensorFlow", "Keras", "PyTorch", "OpenCV", "NLTK"],
  },
  {
    group: "Data",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Vector DBs", "Embeddings"],
  },
  {
    group: "Languages & Tools",
    items: ["Python", "Java", "SQL", "Git", "Docker", "REST APIs"],
  },
  {
    group: "Visualization",
    items: ["Power BI", "Tableau", "Matplotlib", "Seaborn"],
  },
];

export const experience = [
  {
    role: "Systems Engineer",
    org: "Tata Consultancy Services",
    location: "Hyderabad, Telangana",
    period: "Nov 2024 — Present",
    points: [
      "Part of TCS's Generative AI product team, building fast proof-of-concepts to solve real business problems using modern GenAI tools and APIs.",
      "Built a private LLM chatbot for internal company data using Prompt Engineering and Retrieval-Augmented Generation (RAG) for accurate, context-aware answers.",
      "Used LangChain and LangGraph to design, test, and compare multiple AI agent workflows for Agentic AI proof-of-concepts.",
      "Worked with vector databases and embeddings to improve RAG accuracy, turning learnings into reusable prompt templates and AI components.",
    ],
  },
  {
    role: "Data Scientist Intern",
    org: "ExactSpace Technologies Pvt. Ltd.",
    location: "Bangalore, Karnataka",
    period: "Aug 2023 — May 2024",
    points: [
      "Built predictive models and performed analytics using Python, including time series analysis and breakdown alert systems for industrial applications.",
    ],
  },
  {
    role: "Freelancer",
    org: "Independent",
    location: "Remote",
    period: "Dec 2021 — Aug 2023",
    points: [
      "Took on diverse projects: Facebook link prediction, vehicle counting and speed estimation, NLP-based sentiment analysis, e-commerce development, and CAD-based aircraft design.",
      "Worked as a Subject Matter Expert for Chegg, developing and reviewing content on Programming Languages, Full Stack Web Development, TOC, DSA, Networks, and Operating Systems.",
    ],
  },
];

export const projects = [
  {
    title: "Document Classification with BERT",
    tags: ["NLP", "Transfer Learning", "HuggingFace"],
    description:
      "Fine-tuned a BERT model via transfer learning to classify labeled documents, improving accuracy on downstream NLP tasks.",
  },
  {
    title: "Plant Disease Detection Web App",
    tags: ["CNN", "Keras", "Deep Learning"],
    description:
      "Built a CNN model wrapped in a web app that predicts plant leaf infections and reports confidence scores for healthy vs. infected classification.",
  },
  {
    title: "Forecasting Cyber Security Attacks",
    tags: ["ARIMA", "EDA", "Time Series"],
    description:
      "Built a time-series forecasting model using ARIMA on past incident data, with EDA to surface attack patterns ahead of time.",
  },
  {
    title: "Image Generation with DCGAN",
    tags: ["GANs", "Generative AI", "PyTorch"],
    description:
      "Trained a Deep Convolutional GAN from scratch to generate realistic, high-resolution images — early hands-on work in generative modeling.",
  },
  {
    title: "WhatsApp Personal File Vault Bot",
    tags: ["FastAPI", "Groq / Llama 3", "Supabase"],
    description:
      "A WhatsApp bot (Meta Cloud API + Cloudinary + Supabase + Groq/Llama 3) that lets people store and retrieve personal files through chat.",
  },
  {
    title: "Tokenizer Playground (OSS contribution)",
    tags: ["Open Source", "Tokenization", "React + FastAPI"],
    description:
      "Forked and contributed to a tokenizer visualizer comparing a simple regex tokenizer against OpenAI's TikToken BPE tokenizer, side by side.",
  },
];

export const certifications = [
  { name: "Generative AI for Data Scientists", org: "IBM" },
  { name: "Foundations: Data, Data, Everywhere", org: "Google" },
  { name: "GRID 4.0 — Software Development Challenge", org: "Flipkart (Hackathon)" },
  { name: "Developer Virtual Program", org: "Accenture" },
];

export const education = {
  degree: "M.Tech Integrated, CSE (Business Analytics)",
  school: "Vellore Institute of Technology (VIT University)",
  location: "Chennai, Tamil Nadu",
  period: "2019 — 2024",
  detail: "8.48 / 10 CGPA",
};
