export type Project = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  year: string;
  role: string;
  status: string;
  problem: string;
  solution: string;
  architecture: string[];
  challenges: string[];
  outcome: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  accent: "primary" | "accent";
  flow?: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "ai-calling-scoring-platform",
    index: "01",
    name: "AI Calling & Call-Scoring Platform",
    tagline:
      "A calling backend that schedules AI voice calls, syncs every result to Salesforce and Google Sheets, and scores sales calls.",
    year: "Mar 2026 – Present",
    role: "Backend developer (team project)",
    status: "In production",
    accent: "primary",
    problem:
      "A real estate sales team needed to call many leads and keep Salesforce and spreadsheets current, without manual dialing and data entry.",
    solution:
      "A FastAPI and Celery backend that schedules and dispatches ElevenLabs AI voice-agent calls inside per-job time windows, logs every call in PostgreSQL, syncs results to Salesforce and Google Sheets, and scores sales calls with an LLM rubric. A React dashboard shows live analytics.",
    architecture: [
      "Celery Beat checks active jobs every 2 minutes and queues per-job workers.",
      "Workers read leads from Google Sheets or Salesforce, pick local-presence caller IDs and place the calls through ElevenLabs.",
      "Post-call webhooks update Salesforce and Sheets and write each call to PostgreSQL.",
      "Recordings are transcribed with faster-whisper and scored by an LLM rubric (Claude or OpenAI, switchable).",
      "An invoice workflow: upload a PDF or image, OpenAI extracts the fields, the user reviews, and it fills a Google Sheet and archives the receipt to Dropbox.",
      "Backend on Railway.",
    ],
    challenges: [
      "Reliable scheduling across time windows with voicemail redials.",
      "Keeping Salesforce, Sheets and PostgreSQL consistent from webhooks.",
      "Turning messy invoices into a fixed sheet layout with a human review step.",
    ],
    outcome:
      "5,400+ Salesforce-driven calls to 1,577 leads, with the team no longer dialing or re-keying results by hand. I built much of the dispatch and data layer, and the invoice workflow end to end.",
    metrics: [
      { label: "Calls placed", value: "5,400+" },
      { label: "Leads called", value: "1,577" },
      { label: "Peak calls in a day", value: "1,275" },
      { label: "Dashboard refresh", value: "5s" },
    ],
    stack: [
      "FastAPI",
      "Celery",
      "PostgreSQL",
      "ElevenLabs",
      "Salesforce",
      "Google Sheets",
      "faster-whisper",
      "OpenAI",
      "Claude",
      "React",
      "TypeScript",
      "Railway",
    ],
  },
  {
    id: "five-flow-call-sms-system",
    index: "02",
    name: "Five-Flow n8n Call & SMS System",
    tagline:
      "Five connected n8n workflows that answer a real estate company's inbound calls and texts, call new leads, book appointments and score every AI call.",
    year: "Apr 2026",
    role: "Sole builder",
    status: "In production",
    accent: "accent",
    problem:
      "The team couldn't pick up every call and text after hours, so leads waited and bookings were missed.",
    solution:
      "Five connected workflows (about 77 nodes) on n8n, built around ElevenLabs voice agents, Twilio SMS, Calendly and Salesforce.",
    architecture: [
      "Flow 1 routes inbound calls by business hours read from a sheet.",
      "Flow 2 takes a new lead from Zapier and calls from a number matching its area code (242 numbers).",
      "Flow 3 is an SMS agent: Claude classifies each reply, writes qualification answers, and extracts lead details into a sheet.",
      "Flow 4 books the Calendly slot the lead asked for and texts the link, or suggests the closest slot if it is taken.",
      "Flow 5 scores every AI call with a Claude rubric, logs it, marks the Salesforce lead processed and posts a Chatter note.",
    ],
    challenges: [
      "Connecting the phone numbers across Twilio and ElevenLabs.",
      "Updating Salesforce lead variables and Chatter from the scoring flow.",
      "Handling a slot another lead had already booked.",
    ],
    outcome:
      "The team no longer covers inbound calls and texts after hours, and every AI call gets a consistent score.",
    metrics: [
      { label: "Workflows", value: "5" },
      { label: "Nodes", value: "about 77" },
      { label: "Local numbers", value: "242" },
      { label: "Built by", value: "1 person" },
    ],
    stack: [
      "n8n",
      "Claude",
      "ElevenLabs",
      "Twilio",
      "Calendly",
      "Salesforce",
      "Zapier",
      "Google Sheets",
    ],
  },
  {
    id: "mavlit-sponsorship-matching",
    index: "03",
    name: "MAVLIT, AI Sponsorship Matching",
    tagline:
      "A SaaS that matches content creators with brands that fit their content, then writes the pitch and estimates their rate.",
    year: "Jul – Oct 2026",
    role: "Backend developer",
    status: "Beta",
    accent: "primary",
    problem:
      "Creators struggle to find relevant brands, the right contact, and a fair rate, and cold outreach is generic.",
    solution:
      "A FastAPI backend that filters brands, shortlists them with pgvector similarity search, scores each match from 0 to 100 with an LLM, and generates personalised pitches and rate estimates from the creator's own posts.",
    architecture: [
      "Hard filters, then a pgvector shortlist of 300 brands, then LLM scoring in batches.",
      "Apify and YouTube pipelines collect creator content; Apollo enriches brand contacts.",
      "A benchmark-based rate estimator and streamed pitch generation.",
      "Per-user daily caps on LLM and scraping use.",
      "React frontend connected through a secured proxy.",
    ],
    challenges: [
      "Relevance over keyword matches.",
      "Noisy creator and brand data.",
      "Reliable contact information.",
    ],
    outcome: "A working beta with a 3,600+ brand database across several niches.",
    metrics: [
      { label: "Brands", value: "3,600+" },
      { label: "Match score", value: "0–100" },
      { label: "Shortlist", value: "300" },
      { label: "Status", value: "Beta" },
    ],
    stack: ["FastAPI", "PostgreSQL", "pgvector", "SQLAlchemy", "LLMs", "Apify", "React"],
  },
  {
    id: "clinic-sms-receptionist",
    index: "04",
    name: "AI SMS Receptionist for a Clinic",
    tagline:
      "An n8n agent that books, reschedules and cancels clinic appointments by text, and hands anything unclear to staff.",
    year: "Nov 2026",
    role: "Sole builder",
    status: "Delivered",
    accent: "accent",
    problem: "A clinic's receptionist spent time on repetitive appointment texts.",
    solution:
      "An n8n workflow with a Claude agent that talks to the clinic's Zurili system. It only confirms an action after the system confirms it worked.",
    architecture: [
      "Zurili webhooks feed an event router, then patient and appointment lookup.",
      "The agent has four tools: check availability, schedule, reschedule and cancel.",
      "Structured output with message, condition, confidence and reasoning.",
      "Only booking, rescheduling and cancelling replies are sent automatically; everything else goes to the clinic team.",
      "Rolling conversation summary, Supabase logging, a missed-appointment reminder workflow and automatic API-token renewal.",
    ],
    challenges: [
      "Local time zone handling (Australia/Darwin).",
      "Offering only slots that follow the clinic's rules.",
      "Never claiming success before the API confirms.",
    ],
    outcome:
      "Delivered in about 10 days and tested by replaying historical patient conversations.",
    metrics: [
      { label: "Workflows", value: "3" },
      { label: "Agent tools", value: "4" },
      { label: "Time zone", value: "Australia/Darwin" },
      { label: "Built in", value: "about 10 days" },
    ],
    stack: ["n8n", "Claude", "Zurili API", "Supabase", "Webhooks"],
  },
  {
    id: "sf-voice-ai",
    index: "05",
    name: "SF Voice AI",
    tagline:
      "A desktop app that transcribes a live sales call and suggests the next reply beside the lead's Salesforce record.",
    year: "May 2026",
    role: "Developer",
    status: "Prototype",
    accent: "primary",
    problem: "Reps juggled a CRM tab, notes and a script during live calls.",
    solution:
      "An Electron app that captures the rep and the lead on separate audio streams, transcribes both with Deepgram and asks Claude for a short suggestion after each thing the lead says.",
    architecture: [
      "Two FFmpeg audio streams, one for the lead and one for the rep.",
      "Two live Deepgram connections with interim and final text.",
      "Claude Haiku suggestions from the last 30 turns plus Salesforce context; stale requests are cancelled.",
      "Salesforce lookup by phone number through OAuth (Lead, Opportunity, Contact).",
      "A compact always-on-top window with a tray menu.",
    ],
    challenges: [
      "Capturing call audio across operating systems with virtual audio devices.",
      "Keeping suggestions short and current.",
    ],
    outcome: "A working prototype of the full flow.",
    metrics: [
      { label: "Audio streams", value: "2" },
      { label: "Transcription", value: "Deepgram" },
      { label: "Suggestions", value: "2–3 sentences" },
      { label: "Status", value: "Prototype" },
    ],
    stack: ["Electron", "JavaScript", "FFmpeg", "Deepgram", "Claude", "Salesforce API"],
  },
  {
    id: "sheets-monday-sync",
    index: "06",
    name: "Google Sheets and Monday.com Two-Way Sync",
    tagline: "A sheet menu that fills deal data from Monday.com and pushes edits back.",
    year: "Axioware",
    role: "Developer",
    status: "Shipped",
    accent: "accent",
    problem: "The team typed the same deal data into both Google Sheets and Monday.com.",
    solution:
      "A Google Apps Script with a custom menu. Paste Monday lead IDs into the ID column, run it, and every row fills with the latest data. Edits in the sheet push back to Monday through GraphQL mutations.",
    architecture: [
      "Monday GraphQL API reads by item ID.",
      "Batching and retries for large lists and missing records.",
      "Updates fields like prices, escrow dates, deposits, notes and transaction status.",
      "A custom menu for non-technical users.",
    ],
    challenges: [
      "API limits and missing records.",
      "Mapping many financial fields correctly.",
    ],
    outcome: "The team no longer re-types deal data between systems.",
    metrics: [
      { label: "Directions", value: "2" },
      { label: "Trigger", value: "Sheets menu" },
      { label: "Data source", value: "Monday.com" },
    ],
    stack: ["Google Apps Script", "Monday.com GraphQL API", "Google Sheets"],
  },
  {
    id: "ulcer-classification",
    index: "07",
    name: "AI-Based Ulcer Classification System",
    tagline:
      "An endoscopic diagnostic support tool that classifies GI images into 8 categories, with Grad-CAM heatmaps.",
    year: "2025 – 2026",
    role: "Final Year Project · Lead",
    status: "Final year project",
    accent: "primary",
    problem: "Reviewing endoscopic images by hand is slow.",
    solution:
      "A fine-tuned DenseNet121 served through a Flask app that classifies each image, shows a Grad-CAM heatmap, and rejects low-confidence predictions.",
    architecture: [
      "DenseNet121 fine-tuned in two phases.",
      "Grad-CAM overlay next to every prediction.",
      "Predictions under 65% confidence are rejected.",
      "MySQL stores patients, doctors and reports with admin and doctor portals.",
      "An n8n workflow emails the patient a PDF report.",
    ],
    challenges: [
      "Overfitting on a moderate medical dataset.",
      "Making results understandable to non-technical users.",
    ],
    outcome: "92.98% test accuracy across 8 classes.",
    metrics: [
      { label: "Test accuracy", value: "92.98%" },
      { label: "Macro F1", value: "0.93" },
      { label: "Classes", value: "8" },
      { label: "Test images", value: "242" },
    ],
    stack: ["TensorFlow", "Keras", "DenseNet121", "Grad-CAM", "Flask", "MySQL", "n8n"],
    flow: [
      "Image Upload",
      "Preprocessing",
      "DenseNet121",
      "Grad-CAM",
      "MySQL Log",
      "n8n PDF + Email",
    ],
  },
];

export const SKILL_GROUPS: {
  category: string;
  caption: string;
  items: string[];
}[] = [
  {
    category: "AI",
    caption: "Reasoning, voice, and vision — used in production, not demos.",
    items: ["OpenAI", "Anthropic Claude", "ElevenLabs", "Deepgram", "faster-whisper", "TensorFlow/Keras", "DenseNet121", "Grad-CAM", "AI Agents", "Voice Agents", "Prompt Engineering"],
  },
  {
    category: "Automation",
    caption: "Wiring systems that would otherwise be jobs.",
    items: ["n8n", "Zapier", "Google Apps Script", "Celery Workflows", "Webhooks", "Retries & Error Handling"],
  },
  {
    category: "Backend",
    caption: "APIs and services that stay up under real traffic.",
    items: ["Python", "FastAPI", "Flask", "REST & GraphQL APIs", "PostgreSQL", "pgvector", "MySQL", "Redis", "Supabase", "Async I/O"],
  },
  {
    category: "Integrations",
    caption: "The unglamorous glue that makes automations useful.",
    items: ["Salesforce", "Twilio", "Monday.com", "GoHighLevel", "Calendly", "Zurili", "Google Sheets", "Dropbox", "Airtable", "Close.com", "OpusClip"],
  },
  {
    category: "Infrastructure",
    caption: "Shipping, running, and observing systems in the wild.",
    items: ["Railway", "GitHub Actions", "Git"],
  },
  {
    category: "Client & Desktop",
    caption: "Interfaces where they actually help the operator.",
    items: ["Electron", "TypeScript", "React", "Realtime UIs"],
  },
];

export const TIMELINE: {
  year: string;
  title: string;
  place: string;
  body: string;
  tag: string;
}[] = [
  {
    year: "2026 —",
    title: "AI Automation Developer",
    place: "Axioware",
    tag: "Now",
    body: "Building production AI systems for sales and operations teams: an AI calling and call-scoring platform, an AI sponsorship-matching SaaS, n8n call and SMS automation, a clinic appointment receptionist, and the backends behind them.",
  },
  {
    year: "2025 – 2026",
    title: "Final Year Project — AI Ulcer Classification",
    place: "University",
    tag: "Capstone",
    body: "Designed and shipped a full-stack endoscopic diagnostic tool: a fine-tuned DenseNet121 behind a Flask app, Grad-CAM explainability, MySQL with doctor and admin portals, and an n8n reporting workflow.",
  },
  {
    year: "2024 – 2025",
    title: "Software Engineering Intern",
    place: "Gul Ahmed Textile Mills Limited",
    tag: "Internship",
    body: "Interned in the IT department at one of Pakistan's largest textile manufacturers. Supported and built internal software systems that teams relied on day-to-day.",
  },
  {
    year: "Nov 2024 – Feb 2025",
    title: "Lead — AI Student Club",
    place: "University",
    tag: "Community",
    body: "Lead Member of the AI Student Club. Led a 5-person team building a sign-language recognition system and ran Python, SQL and ML workshops for 20+ students.",
  },
  {
    year: "2022 – 2026",
    title: "B.S. Artificial Intelligence",
    place: "SMIU, Karachi",
    tag: "Education",
    body: "Focused on machine learning, neural networks, and applied AI — plus the engineering the syllabus wouldn't teach: production APIs, integrations, and infrastructure. CGPA 3.05.",
  },
];