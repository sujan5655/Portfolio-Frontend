/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — the single place to edit everything on the site.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  • Change text, links, skills, projects, journey and education here.
 *  • Components only read from this file, so you never need to touch them to
 *    add a project, swap an image or publish a live URL.
 *  • Leave a URL as "" when you don't have it yet. The UI hides empty links
 *    (or shows a subtle "Coming soon" label for project demos / repos).
 *
 *  Images live in /public. A path like "/images/projects/foo.png" maps to
 *  frontend/public/images/projects/foo.png.
 */

import { colorThemes } from "./colors";
import type { PortfolioContent } from "./types";

export const portfolio: PortfolioContent = {
  /* ── Personal information ─────────────────────────────────────────────── */
  personal: {
    name: "Sujan Chaudhary",
    titles: [
      "AI Engineer",
      "Python Developer",
      "Node.js Developer",
      "Full-Stack Developer",
    ],
    location: "Kathmandu, Nepal",
    availableForWork: true,
    headline: "I build AI agents and the full-stack software around them.",
    // Words from the headline shown in the accent colour.
    headlineHighlight: "AI agents",
    intro:
      "I design LLM-powered assistants, multi-step agent workflows and RAG applications, then ship them inside real products with Python and Node.js backends and clean React and Next.js interfaces.",
    // Put your photo at public/images/profile/photo.jpg and set this to
    // "/images/profile/photo.jpg" (square, at least 400×400 px).
    avatar: "/images/profile/avatar.svg",
    // Your CV, stored in public/resume/.
    resumeUrl: "/resume/Sujan_Chaudhary_CV.pdf",
    email: "sujanchaudhary6640@gmail.com",
    socials: {
      github: "https://github.com/sujan5655",
      linkedin: "https://www.linkedin.com/in/sujan-chaudhary-0b3055266/",
    },
  },

  /* ── About ────────────────────────────────────────────────────────────── */
  about: {
    heading: "Software that thinks a step ahead",
    paragraphs: [
      "My work sits where large language models meet everyday software. I build AI agents that can reason over a task, call tools and finish real work: writing a researched blog post end to end, answering questions from lecture slides, or giving a spoken skin-care consultation from a voice note and a photo.",
      "Most of that work happens in Python with LangChain and LangGraph. I model workflows as explicit graphs of steps, connect agents to tools through the Model Context Protocol (MCP), and ground answers in real documents with retrieval-augmented generation (RAG), embeddings and vector databases.",
      "An agent is only useful inside a product people can use, so I build the rest of the stack too: Django REST Framework, FastAPI and Node.js/Express backends, PostgreSQL and MongoDB data models, and React and Next.js frontends. I deploy with Docker, Nginx and AWS, and I'm finishing a BSc (Hons) in Computer System Engineering at ISMT in Kathmandu.",
    ],
    approach: [
      {
        title: "Start from the workflow",
        color: "pine",
        body: "I map the real steps a person takes before deciding where an LLM adds value and where plain code is better.",
      },
      {
        title: "Make agents observable",
        color: "lake",
        body: "Explicit graphs, typed state and tool boundaries make agent behaviour easy to trace, test and fix.",
      },
      {
        title: "Ship the whole product",
        color: "ochre",
        body: "APIs, databases and interfaces get the same care as the model layer, so the result is usable from day one.",
      },
    ],
    focusAreas: [
      "Large language models",
      "AI agents",
      "LangChain & LangGraph",
      "Model Context Protocol",
      "Retrieval-augmented generation",
      "Python development",
      "Backend & full-stack",
      "Workflow automation",
    ],
  },

  /* ── Skills ───────────────────────────────────────────────────────────────
   *  `icon` is one of: code, brain, server, layout, cloud
 *  `color` is one of the names in content/colors.ts (pine, lake, ochre, clay, heather, moss, stone)
   *  Remove or add items freely; only list what you actually use.
   */
  skills: [
    {
      category: "Programming languages",
      icon: "code",
      color: "lake",
      items: ["Python", "JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
    },
    {
      category: "AI & machine learning",
      icon: "brain",
      color: "pine",
      items: [
        "LangChain",
        "LangGraph",
        "LLM APIs (OpenAI, Groq)",
        "RAG",
        "Embeddings",
        "Vector databases",
        "AI agents",
        "MCP",
        "Prompt engineering",
      ],
    },
    {
      category: "Backend",
      icon: "server",
      color: "moss",
      items: ["Django", "Django REST Framework", "FastAPI", "Node.js", "Express.js", "REST APIs"],
    },
    {
      category: "Frontend",
      icon: "layout",
      color: "clay",
      items: [
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Shadcn UI",
        "Redux Toolkit",
        "Zustand",
        "TanStack Query",
        "Axios",
      ],
    },
    {
      category: "Databases",
      icon: "database",
      color: "heather",
      items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "ChromaDB"],
    },
    {
      category: "Cloud & DevOps",
      icon: "cloud",
      color: "ochre",
      items: ["AWS", "Docker", "Nginx", "Linux", "Git", "GitHub"],
    },
  ],


  /* ── Projects ─────────────────────────────────────────────────────────────
   *  To add a project: copy one object, give it a unique `id`, drop an image
   *  into /public/images/projects/ and point `image` at it.
   *  To publish a demo: paste the URL into `liveUrl`. Same for `githubUrl`.
   *  `gallery` takes extra screenshots shown in the details view.
   *  `theme` gives each project its own colour (card, badges, buttons, details
 *  view): pick one from content/colors.ts, e.g. colorThemes.lake.
   *  `imageIsPlaceholder: true` marks the generated preview art; set it to
   *  false once you replace the image with a real screenshot.
   */
  // Filter buttons above the projects; `color` comes from content/colors.ts.
  projectCategories: [
    { name: "AI/ML", color: "pine" },
    { name: "Full-Stack", color: "lake" },
    { name: "Automation", color: "ochre" },
  ],
  projects: [
    {
      id: "sasto-bazaar",
      theme: colorThemes.moss,
      title: "Sasto Bazaar",
      summary:
        "A full-stack e-commerce platform with checkout, orders, reviews, coupons and a Groq-powered shopping assistant.",
      description:
        "Sasto Bazaar is a full-stack online store with a Next.js frontend and a Django REST Framework API on PostgreSQL. Shoppers browse and search products, add them to a cart and check out, leave reviews and apply coupons; store owners manage products and orders from an admin dashboard. A Groq-powered shopping assistant recommends products by need or budget and answers store-policy questions. Redis caching speeds up frequently read data, checkout is concurrency-safe, and the whole stack is deployed with Docker Compose and Nginx on an Ubuntu VPS.",
      features: [
        "Product catalogue, search and categories",
        "Cart, concurrency-safe checkout and orders",
        "Product reviews and discount coupons",
        "Admin dashboard for products and orders",
        "Groq-powered shopping assistant for recommendations and store-policy questions",
        "Redis caching for frequently read data",
        "Deployed with Docker Compose and Nginx on an Ubuntu VPS",
      ],
      technologies: ["Next.js", "Django REST Framework", "PostgreSQL", "Redis", "Groq", "Docker", "Nginx"],
      categories: ["Full-Stack", "AI/ML"],
      image: "/images/projects/sasto-bazaar.webp",
      imageIsPlaceholder: false,
      gallery: [],
      githubUrl: "https://github.com/sujan5655/Sasto-Bazaar",
      liveUrl: "https://sujan-chaudhary.com.np/",
    },
    {
      id: "blog-agent",
      theme: colorThemes.clay,
      title: "BlogCraft AI: Blog Writing Agent",
      summary:
        "A LangGraph writing studio that turns a topic into a researched, structured blog post with generated visuals.",
      description:
        "BlogCraft AI turns a single topic into a complete article through a multi-step LangGraph workflow. A router decides whether the topic needs web research (Tavily); an orchestrator plans the post; worker nodes write the sections in parallel; a reducer combines and refines them into one article. The workflow then plans and generates supporting images and places them in the Markdown output. The Streamlit app shows the article and visuals and lets you download the result as Markdown.",
      features: [
        "Topic-based blog generation",
        "Web research with Tavily Search when the topic needs it",
        "Orchestrator plans the article before writing",
        "Parallel section writing with worker nodes",
        "Reducer combines and refines sections into one article",
        "AI image generation and placement",
        "Preview and Markdown download in a Streamlit dashboard",
      ],
      technologies: ["Python", "LangGraph", "LangChain", "OpenAI", "Tavily Search", "Streamlit"],
      categories: ["AI/ML", "Automation"],
      image: "/images/projects/blog-agent.webp",
      imageIsPlaceholder: false,
      gallery: [
        { src: "/images/projects/blog-agent-home.webp", caption: "Create a new blog" },
        { src: "/images/projects/blog-agent-article.webp", caption: "Finished article preview" },
        { src: "/images/projects/blog-agent-sections.webp", caption: "Researched sections with sources" },
      ],
      githubUrl: "https://github.com/sujan5655/blog-writing-agent-using-langgraph",
      liveUrl: "https://sujan5655-blog-writing-agent-using-langgraph-app-fnxhsy.streamlit.app/",
    },
    {
      id: "ai-skin-specialist",
      theme: colorThemes.lake,
      title: "AI Skin Specialist",
      summary:
        "A voice, image and video skin-consultation assistant that listens to the patient and answers with a spoken reply.",
      description:
        "The patient describes their skin concern by voice and adds a photo or video of the affected area. OpenAI Whisper turns the speech into text, a MiniMax vision model reviews the description and the image to write a doctor-style reply, and Deepgram text-to-speech reads that reply aloud. It runs as a Streamlit app; the guidance is informational and not a medical diagnosis.",
      features: [
        "Record or upload a voice description",
        "Speech-to-text with OpenAI Whisper",
        "Image and video upload of the affected area",
        "Doctor-style reply from a MiniMax vision model",
        "Spoken answer with Deepgram text-to-speech",
        "Clear note that guidance is not a medical diagnosis",
      ],
      technologies: ["Python", "Streamlit", "OpenAI Whisper", "MiniMax Vision", "Deepgram TTS"],
      categories: ["AI/ML"],
      image: "/images/projects/ai-skin-specialist.webp",
      imageIsPlaceholder: false,
      gallery: [],
      githubUrl: "https://github.com/sujan5655/ai-skin-specialist",
      liveUrl: "https://ai-skin-specialist-ukkkfq3tzbqhitugwzkx9g.streamlit.app/",
    },
    {
      id: "studybuddy",
      theme: colorThemes.olive,
      title: "StudyBuddy: AI Revision Assistant",
      summary:
        "A RAG study assistant that answers questions, explains slides and builds quizzes from your lecture PDFs and PowerPoints.",
      description:
        "Upload lecture slides and StudyBuddy answers questions about them, explains individual slides and generates quizzes, citing the source slide in every answer. Its document pipeline reads text, diagrams, speaker notes and scanned or screenshot pages through OCR, with English and Nepali support from multilingual embeddings. A LangChain tool-calling agent keeps conversation memory, generates Pydantic-validated quizzes and tracks progress by topic. Built as the capstone of the Generative AI internship at Code IT.",
      features: [
        "Answers questions with the source slide cited",
        "Slide explanations and quiz generation",
        "Reads text, diagrams, speaker notes and scanned pages (OCR)",
        "English and Nepali support with multilingual embeddings",
        "Tool-calling agent with conversation memory",
        "Pydantic-validated quizzes and topic-wise progress tracking",
        "Containerised with Docker Compose and Nginx",
      ],
      technologies: ["FastAPI", "LangChain", "ChromaDB", "Llama (Groq)", "Tesseract OCR", "React", "TypeScript", "Docker"],
      categories: ["AI/ML", "Full-Stack"],
      image: "/images/projects/studybuddy.webp",
      imageIsPlaceholder: true,
      gallery: [],
      githubUrl: "",
      liveUrl: "",
    },
    {
      id: "mcp-voice-agent",
      theme: colorThemes.heather,
      title: "MCP Voice Agent",
      summary:
        "A voice-enabled AI assistant that pairs conversational AI with MCP tool integrations to carry out tasks in Notion and Gmail.",
      description:
        "Speak a request and the assistant transcribes it, works out the intent and routes it to the right agent. Through Model Context Protocol servers it can read and act on Notion pages and Gmail, then answer back with synthesised speech. Tool calling and multi-agent orchestration let one voice command trigger a whole workflow.",
      features: [
        "Voice input with speech-to-text transcription",
        "Spoken replies with text-to-speech",
        "MCP integration with Notion and Gmail",
        "LLM tool calling",
        "Multi-agent task routing",
        "Automated multi-step workflows",
      ],
      technologies: ["Python", "FastAPI", "LangChain", "MCP", "OpenAI"],
      categories: ["AI/ML", "Automation"],
      image: "/images/projects/mcp-voice-agent.webp",
      imageIsPlaceholder: true,
      gallery: [],
      githubUrl: "",
      liveUrl: "",
    },
    {
      id: "script-generator",
      theme: colorThemes.ochre,
      title: "AI Script Generator",
      summary:
        "A multi-stage LLM workflow that turns raw content into an engaging YouTube script, with an optional Hinglish version.",
      description:
        "Raw notes or transcripts go in; a ready-to-record script comes out. A LangGraph pipeline running on Groq-hosted models cleans and edits the source text, writes a script with a strong opening hook, and can translate the final script into natural Hinglish for a wider audience.",
      features: [
        "Automated text cleanup and editing",
        "YouTube script generation",
        "Attention-grabbing opening hooks",
        "Hinglish translation",
        "Multi-stage LLM workflow",
        "LangGraph orchestration",
      ],
      technologies: ["Python", "LangGraph", "Groq", "LLMs"],
      categories: ["AI/ML", "Automation"],
      image: "/images/projects/script-generator.webp",
      imageIsPlaceholder: true,
      gallery: [],
      githubUrl: "",
      liveUrl: "",
    },
    {
      id: "retail-erp",
      theme: colorThemes.pine,
      title: "Retail ERP System",
      summary:
        "An enterprise system for running retail operations across branches and warehouses, from product catalogue to stock levels.",
      description:
        "A retail ERP that brings branches, warehouses, products and inventory into one place. A Django and PostgreSQL backend exposes the business data through APIs, and a React admin interface built with RTK Query lets staff manage stock and operations across locations.",
      features: [
        "Branch management",
        "Warehouse management",
        "Inventory tracking",
        "Product management",
        "Backend API integration with RTK Query",
        "Administrative dashboards",
      ],
      technologies: ["React", "RTK Query", "Python", "Django", "PostgreSQL"],
      categories: ["Full-Stack"],
      image: "/images/projects/retail-erp.webp",
      imageIsPlaceholder: true,
      gallery: [],
      githubUrl: "",
      liveUrl: "",
    },
    {
      // From the original portfolio data; remove this block if it isn't yours.
      id: "ai-agent-platform",
      theme: colorThemes.stone,
      title: "AI Agent Platform",
      summary:
        "A platform for building, configuring and running custom AI agents, with LangGraph workflows and MCP tool integrations.",
      description:
        "A modular orchestration platform where users create their own agents, attach external tools through MCP and run stateful, multi-step workflows built on LangGraph. Each agent is defined by its tools, its prompt and its graph, so new behaviours can be composed without rewriting the runtime.",
      features: [
        "Custom agent creation",
        "LangGraph-based stateful workflows",
        "Tool integration through MCP",
        "Agent-based multi-step execution",
      ],
      technologies: ["TypeScript", "LangGraph", "MCP", "React", "Node.js"],
      categories: ["AI/ML", "Full-Stack"],
      image: "/images/projects/ai-agent-platform.webp",
      imageIsPlaceholder: true,
      gallery: [],
      githubUrl: "",
      liveUrl: "",
    },
  ],

  /* ── Development journey ──────────────────────────────────────────────────
   *  Shown as a timeline in the order below. Fill in `period` (e.g. "2023")
   *  and reorder entries so they match your real path. Add a `place` if a
   *  stage happened at a company, internship or course.
   */
  journey: [
    {
      title: "React & Django Intern",
      period: "May 2025 – Jul 2025",
      place: "PI Innovation",
      description:
        "Built responsive, reusable React components and connected them to REST APIs, working on authentication, application state and frontend–backend integration with Django and Django REST Framework.",
      highlights: ["React.js", "Django REST Framework", "Authentication", "State management"],
    },
    {
      title: "Generative AI Intern",
      period: "Jul 2026 – Oct 2026",
      place: "Code IT",
      description:
        "Worked with GPT and Llama models, prompt engineering, RAG architectures, embeddings, vector databases and semantic search, and integrated AI models with backend services. Built StudyBuddy, a RAG study assistant, as the capstone project.",
      highlights: ["LLMs", "RAG", "Vector databases", "FastAPI"],
    },
    {
      title: "Independent AI & full-stack projects",
      period: "",
      place: "",
      description:
        "Building and shipping my own products: the Sasto Bazaar e-commerce platform with a shopping assistant, the BlogCraft LangGraph writing agent and the AI Skin Specialist voice-and-vision assistant.",
      highlights: ["Next.js", "LangGraph", "Groq", "Docker"],
    },
  ],


  /* ── Education & certifications ───────────────────────────────────────── */
  education: [
    {
      degree: "BSc (Hons) Computer System Engineering",
      institution: "International School of Management and Technology (ISMT)",
      period: "Expected January 2027",
      description:
        "Software development, databases, networking and network security, cloud computing, digital forensics and cybersecurity, and information systems.",
    },
    {
      degree: "Higher Secondary Education (+2)",
      institution: "Capital Secondary School",
      period: "October 2022",
      description: "GPA 3.48",
    },
    {
      degree: "Secondary Education Examination (SEE)",
      institution: "Subijimur Memorial English School",
      period: "August 2020",
      description: "GPA 3.95",
    },
  ],
  // Training and certificates. Add a `url` to link a certificate.
  certifications: [
    { name: "AWS Solutions Architect – Associate (training)", issuer: "Code IT", year: "Sep 2026" },
    { name: "Agentic AI", issuer: "Code IT", year: "Aug 2026" },
    { name: "Generative AI", issuer: "Code IT", year: "Jul 2026" },
    { name: "Quality Assurance", issuer: "Code IT", year: "Mar 2026" },
  ],

  /* ── SEO ──────────────────────────────────────────────────────────────── */
  seo: {
    title: "Sujan Chaudhary — AI Engineer & Full-Stack Developer",
    description:
      "Portfolio of Sujan Chaudhary, an AI engineer and full-stack developer in Kathmandu building LLM agents, RAG apps and Next.js, Django and Node.js web applications.",
    ogImage: "/images/og.png",
  },
};
