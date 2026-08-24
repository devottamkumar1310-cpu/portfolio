import { Project } from "../types";

export const PROJECTS: Project[] = [
  {
    id: "eve",
    title: "EVE",
    tagline: "Inventory Intelligence on a Multi-Tenant Decision Layer",
    category: "AI & Backend Systems",
    status: "Completed & Deployed",
    period: "2026",
    importanceLevel: "flagship",
    description: "Inventory intelligence for Shopify fashion brands, built on a multi-tenant decision layer over sales, inventory, and finance data. The LLM compiles natural language into parameterized SQL — it never reads raw rows. PostgreSQL row-level security scopes every query to its tenant. FastAPI, Supabase, Google Gemini API, Cloud Run.",
    problem: [
      "Shopify fashion brands operate in fragmented silos, jumping between distinct platforms for sales, inventory tracking, financial analytics, and client management. This lack of automated data aggregation results in delayed decision-making, unpredicted stockouts, and poor real-time financial visibility."
    ],
    motivation: "Inventory is EVE's entry point; the layer underneath it is general. Raw transactional, inventory, and supply chain data feed a central context engine, so operators can query their business in plain natural language, anticipate inventory bottlenecks, and receive proactive, automated recommendations.",
    solution: "EVE implements a real-time ingestion and analytics engine that aggregates multi-channel data. An LLM-powered assistant processes human-language commands to run analytical queries, while predictive inventory models forecast supply disruptions and automate threshold alerts. The interface is presented as a high-performance operator dashboard.",
    keyCapabilities: [
      "Conversational AI assistant using context-window injection for live querying",
      "Real-time Business Health Monitoring and executive summaries",
      "Predictive Stockout forecasting based on sales velocity and supplier lead times",
      "Multi-tenant Workspace Isolation with strict database access rules",
      "Automated Supplier Reorder Recommendation engine"
    ],
    engineeringHighlights: [
      "Multi-tenant SaaS Architecture with robust row-level security policies.",
      "AI-powered business intelligence translating natural language queries to structured parameters.",
      "Executive dashboard rendering real-time business health indices and analytics.",
      "Inventory intelligence engine utilizing sales velocity algorithms to forecast stock depletion.",
      "Serverless event routing built on Google Cloud Run to process incoming webhooks with low latency."
    ],
    techStackBreakdown: [
      {
        category: "Frontend",
        technologies: ["Next.js 15", "React 19", "Tailwind CSS", "Framer Motion"]
      },
      {
        category: "Backend",
        technologies: ["FastAPI", "Python", "Uvicorn"]
      },
      {
        category: "Database",
        technologies: ["PostgreSQL", "Supabase", "Row-Level Security (RLS)"]
      },
      {
        category: "AI Layer",
        technologies: ["Google Gemini API", "Structured Outputs", "Context Injection"]
      },
      {
        category: "Infrastructure",
        technologies: ["Google Cloud Run", "Vercel", "Docker"]
      }
    ],
    technicalChallenges: [
      {
        title: "Multi-Tenant Data Isolation",
        problem: "Designing a database where different business clients share the same physical database instances but must remain strictly isolated, with absolute guarantees that Client A can never access or accidentally read Client B's data.",
        solution: "Leveraged Supabase's native PostgreSQL Row-Level Security (RLS) policies. Created tenant-specific organization IDs and dynamically verified users' JWT tokens on every database request, validating the tenant identity at the SQL layer before returning any row."
      },
      {
        title: "Context Optimization for the AI Assistant",
        problem: "Feeding large datasets directly to the Gemini API was expensive, slow, and risked hallucination or reaching context window limits during busy queries.",
        solution: "Implemented a structured semantic router. Instead of dumping raw data into the LLM, the model is used as a compiler to map natural language to specific data parameters or parameterized SQL templates. The backend executes the query locally and injects only the relevant tabular result back into the model for final natural language synthesis."
      }
    ],
    results: [
      "Aggregated data across 3 core operational modules (AI Assistant, Inventory, Financials) in a single platform.",
      "Orchestrated 2 independent AI agents managing query analysis and alert generation.",
      "Reduced manual inventory forecasting time from hours to instantaneous dashboard indicators.",
      "Achieved sub-100ms response times for core API transactional queries."
    ],
    lessonsLearned: "Building EVE highlighted the necessity of shifting complex security logic to the database layer via row-level security and indexing, and proved that using LLMs as structured action-compilers is far more robust than letting them read and reason over large raw text outputs.",
    screenshots: ["/assets/eve_landing.png"],
    // Backwards compatibility fields for Resume/Header
    techStack: ["Next.js 15", "FastAPI", "PostgreSQL", "Google Gemini API", "Cloud Run"],
    githubLink: "https://github.com/devottamkumar1310-cpu",
    liveLink: "https://www.eveinventory.in",
    vision: "To extend the inventory product into a unified decision layer across sales, inventory, and financial data, with real-time forecasting and conversational queries over each."
  },
  {
    id: "friday",
    title: "FRIDAY",
    tagline: "AI Adaptive Study Planner for Competitive Exams",
    category: "AI Exam Prep Intelligence",
    status: "Currently Building",
    period: "2026 - Present",
    importanceLevel: "major",
    description: "Constraint-based planning engine for competitive exam preparation. Models learner behavior across pace, retention, and modality. Reschedules on every missed task, holding daily capacity and exam deadlines as hard bounds. FastAPI, PostgreSQL, Google Gemini API.",
    problem: [
      "Traditional educational platforms offer rigid, one-size-fits-all curricula that ignore individual student learning behaviors, pacing, and cognitive styles. This mismatch leads to poor student engagement, high dropout rates in online courses, and study plans that don't adapt to how a student is actually progressing."
    ],
    motivation: "Treat exam preparation as a scheduling problem under hard constraints rather than a static content feed. Interaction patterns, assessment scores, and preferred modality drive a plan that adapts as the student falls ahead or behind.",
    solution: "Structured diagnostics map each learner into a behavioral profile. A constraint-based scheduler generates the study plan and re-plans on every miss, while an AI study agent decomposes syllabi into sequenced tasks weighted by comprehension scores.",
    keyCapabilities: [
      "Behavioral profiling across pace, retention, and modality dimensions",
      "Constraint-based scheduler enforcing fixed daily capacity limits",
      "Dynamic syllabus pathways that re-plan against completion rates",
      "Resource ranking driven by per-topic comprehension scores",
      "AI study agent decomposing syllabi into sequenced tasks"
    ],
    engineeringHighlights: [
      "Constraint solver redistributing missed tasks without breaching daily capacity or syllabus deadlines.",
      "Behavioral analysis tracking drop-off and engagement to adjust topic difficulty.",
      "Hybrid resource ranking resolving cold-start gaps that collaborative filtering cannot cover."
    ],
    techStackBreakdown: [
      {
        category: "Frontend",
        technologies: ["Next.js 15", "React 19", "Tailwind CSS", "Lucide Icons"]
      },
      {
        category: "Backend",
        technologies: ["FastAPI", "Python", "Pydantic"]
      },
      {
        category: "Database",
        technologies: ["PostgreSQL", "SQLAlchemy", "Relational Schema Design"]
      },
      {
        category: "AI Layer",
        technologies: ["Google Gemini API", "Structured Prompts", "Embeddings"]
      }
    ],
    technicalChallenges: [
      {
        title: "Constraint-Preserving Re-Planning",
        problem: "Students miss scheduled tasks constantly. Naive rollover compounds backlog into unachievable days, while dropping tasks silently breaks syllabus coverage before the exam date.",
        solution: "Built a constraint-based scheduler that treats daily capacity as a hard bound and syllabus completion as a fixed deadline. Missed tasks are re-distributed across remaining days by priority and topic dependency, with per-topic comprehension scores weighting how much repeat coverage each unit receives."
      }
    ],
    results: [
      "Profile framework tracking 5 distinct behavioral dimensions.",
      "Recommendation store serving topic-ranked resources against comprehension scores.",
      "Interactive dashboard surfacing plan adherence and backlog in real time."
    ],
    lessonsLearned: "FRIDAY reinforced that planning quality is bounded by input quality. Short structured diagnostics yield far better personalization than inferring learner behavior from unstructured interaction logs.",
    // Backwards compatibility fields for Resume/Header
    techStack: ["Next.js 15", "FastAPI", "PostgreSQL", "Python", "Tailwind CSS"],
    githubLink: "https://github.com/devottamkumar1310-cpu",
    vision: "A study planning system that holds syllabus deadlines and daily capacity as hard constraints while adapting to real learner behavior.",
    currentProgress: "Focusing on the Scheduling Engine, Assessment Framework, Recommendation System, Analytics Dashboard, and Planning Intelligence Layer."
  },
  {
    id: "slayers",
    title: "SLAYERS",
    tagline: "AI Visual Research & Asset Sourcing Engine",
    category: "AI & Retrieval Systems",
    status: "Completed & Deployed",
    period: "2026",
    importanceLevel: "major",
    description: "SLAYERS turns a video script into a ready-to-use visual research board. It segments narration into timed scenes, classifies what each moment needs (product UI, logo, B-roll, chart, etc.), searches multiple asset providers concurrently, and ranks every candidate with an explainable 0-100 relevance score — never a black-box number. FastAPI, SQLAlchemy, Next.js 14.",
    problem: [
      "Video producers and researchers manually scrub scripts scene-by-scene to figure out what visual asset each moment needs, then repeat the same keyword search across multiple stock and archive providers by hand, sifting through irrelevant or low-quality results with no way to explain why a given asset was chosen over another."
    ],
    motivation: "The interesting problem wasn't UI — it was retrieval quality. Naive keyword search on providers like Wikimedia Commons returned scanned PDFs instead of screenshots, because long queries only match documents with a full text layer. Getting from noisy keyword matching to intent-aware, explainable ranking was the core engineering challenge.",
    solution: "LAYERS segments narration into timed scenes, classifies the visual intent of each moment (product UI, logo, B-roll, chart, etc.), and searches multiple asset providers concurrently. Every candidate is scored 0-100 with an explainable breakdown instead of an opaque relevance number, and intent-aware type filtering prevents a document from outranking a screenshot on keyword overlap alone.",
    keyCapabilities: [
      "Script segmentation into timed scenes with per-scene visual intent classification",
      "Concurrent search across multiple asset providers (including Wikimedia Commons)",
      "Explainable 0-100 relevance scoring for every candidate asset",
      "Intent-aware type filtering (screenshots vs. documents vs. logos vs. B-roll)",
      "Entity extraction rebuilt to avoid full-text-layer bias in document-heavy sources"
    ],
    engineeringHighlights: [
      "Rebuilt entity extraction pipeline to stop naive keyword search from surfacing scanned PDFs over screenshots.",
      "Intent-aware type filtering layer so document assets can't outrank image assets purely on keyword overlap.",
      "Concurrent multi-provider search orchestration to keep board generation fast under real script loads.",
      "Explainable scoring model producing a transparent 0-100 relevance breakdown per asset, not a black-box number."
    ],
    techStackBreakdown: [
      {
        category: "Frontend",
        technologies: ["Next.js 14", "TypeScript", "Tailwind CSS"]
      },
      {
        category: "Backend",
        technologies: ["FastAPI", "Python", "SQLAlchemy"]
      },
      {
        category: "Infrastructure",
        technologies: ["Render", "Vercel"]
      }
    ],
    technicalChallenges: [
      {
        title: "Retrieval Quality on Long-Query Keyword Search",
        problem: "Naive keyword search on Wikimedia Commons returned scanned PDFs instead of screenshots, because long queries generated from scene descriptions only match documents with a full text layer — image assets with sparse metadata lost on raw keyword overlap.",
        solution: "Rebuilt entity extraction to pull out the specific, high-signal terms driving each scene's intent, and added intent-aware type filtering so a document can't outrank a screenshot purely because it has more matchable text. Measured before/after on the same script: 0 recommended-quality assets and 67% document contamination before, 13 recommended and 0% contamination after."
      }
    ],
    results: [
      "Went from 0 recommended-quality assets to 13 recommended assets on the same benchmark script.",
      "Eliminated document contamination entirely: 67% down to 0% on the same script.",
      "Measured before/after on real pipeline output, not estimated."
    ],
    lessonsLearned: "SLAYERS was a reminder that retrieval quality problems are rarely UI problems — the fix lived in entity extraction and intent-aware filtering, not in the search interface. An explainable score also proved more useful for debugging and trust than a single opaque relevance number.",
    // Backwards compatibility fields for Resume/Header
    techStack: ["FastAPI", "SQLAlchemy", "Next.js 14", "TypeScript", "Tailwind CSS"],
    githubLink: "https://github.com/devottamkumar1310-cpu/Slayers",
    liveLink: "https://slayers-amber.vercel.app/",
    vision: "Extend the explainable, intent-aware retrieval layer beyond video research boards to any workflow that needs to source and justify the right visual asset from noisy multi-provider search."
  },
  {
    id: "nasa-space-apps",
    title: "NASA Space Apps Challenge",
    tagline: "Collaborative Hackathon Project & Engineering Experience",
    category: "Hackathon Achievement",
    status: "Completed",
    period: "Oct 2025",
    importanceLevel: "condensed",
    description: "Client-side telemetry portal delivered by a four-member team in 48 hours. Normalizes heterogeneous CSV and nested JSON into interactive spatial grids with no backend, holding 60fps. Vanilla HTML, CSS, JavaScript.",
    problem: [
      "Space agency datasets are often highly complex, massive, and presented in dry raw formats (like JSON or CSV). This makes it difficult for the public, students, and non-specialist researchers to easily visualize, understand, and explore astronomical patterns and environmental metrics."
    ],
    motivation: "Participated in the globally recognized NASA Space Apps Challenge. Our goal was to translate massive, dry satellite/space sensor readouts into an engaging, clean, and interactive visualization dashboard, making orbital trajectories or environmental telemetry intuitive and visually striking.",
    solution: "Collaborated in a four-member team to construct a web-based interactive data portal. We designed a clean dark-themed dashboard that processes raw telemetry data and displays it on interactive spatial grids, supported by clear typography, micro-interactions, and visual representations of celestial coordinates.",
    keyCapabilities: [
      "Raw Space Telemetry Parsing on the client side",
      "Interactive Spatial Data Visualization grids",
      "High-Performance Clean CSS Graphics and layouts",
      "Responsive Cross-Browser Interface and lightweight components"
    ],
    engineeringHighlights: [
      "Rapid prototyping and deployment under a strict 48-hour deadline.",
      "Translating complex space coordinates into canvas-based 2D/3D screen coordinates.",
      "Coordinating version control workflows and task delegation in a fast-paced team environment."
    ],
    techStackBreakdown: [
      {
        category: "Frontend",
        technologies: ["HTML5", "CSS3 (Vanilla)", "JavaScript (ES6+)"]
      },
      {
        category: "Collaboration",
        technologies: ["Git", "GitHub", "Excalidraw"]
      }
    ],
    technicalChallenges: [
      {
        title: "Rapid Multi-Source Data Parsing",
        problem: "During the hackathon, we received diverse data feeds in varying, unaligned formats (some CSV, some nested JSON). We had to parse, clean, and map this data to coordinate grids in real-time on the client side without a dedicated backend.",
        solution: "Wrote lightweight JavaScript parsing utilities that standardized the coordinate keys, applied client-side caching to prevent redundant parsing, and dynamically populated the UI grid on demand, ensuring 60fps scrolling."
      }
    ],
    results: [
      "Delivered a fully functional interactive demo within the 48-hour hackathon limit.",
      "Parsed and mapped complex telemetry data points onto a visual dashboard interface.",
      "Coordinated frontend implementation across 4 team members with zero Git conflicts."
    ],
    lessonsLearned: "The NASA challenge was an intense lesson in scoping: when building under extreme time pressure, choosing standard, reliable, zero-overhead vanilla web technologies (HTML/CSS/JS) is often faster and less error-prone than wasting hours debugging framework configuration issues.",
    // Backwards compatibility fields for Resume/Header
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/devottamkumar1310-cpu",
    responsibilities: [
      "Frontend implementation of the user interface using clean web structures",
      "Testing key interactive components for responsive stability",
      "Debugging client-side code and improving cross-browser compatibility",
      "Supporting technical presentation formulation for evaluation panels"
    ]
  },
  {
    id: "slayers",
    title: "Slayers",
    tagline: "Interactive Web Application & Frontend Architecture",
    category: "Web & Software Architecture",
    status: "Completed & Deployed",
    period: "2025",
    importanceLevel: "supporting",
    description: "Interactive web application built with modern TypeScript and responsive UI component structures, hosted on Vercel.",
    keyCapabilities: [
      "Responsive UI component layout and styling",
      "Client-side state management and user interactions",
      "Clean architecture with modular TypeScript design"
    ],
    techStack: ["TypeScript", "React", "Tailwind CSS", "Vercel"],
    githubLink: "https://github.com/devottamkumar1310-cpu/Slayers",
    liveLink: "https://slayers-amber.vercel.app/"
  }
];
