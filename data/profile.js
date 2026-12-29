/* =====================================================================
   PROFILE & SITE SETTINGS
   Everything personal that shows up in the hero, about section, footer,
   contact page, buttons and filters. Edit the values - not the code.
   ===================================================================== */
SITE_DATA.profile = {

  /* ---- identity ---- */
  name: "Bineesh S",
  brandInitial: "B",                       // letter shown in the logo square
  baseUrl: "https://bineeshs.vercel.app",  // used for SEO / canonical links
  baseTitle: "Bineesh S — AI Engineer & Python Developer",

  /* ---- contact ---- */
  location: "Alappuzha, Kerala, India",
  mapUrl: "https://www.google.com/maps?q=Alappuzha,+Kerala,+India",
  email: "sbineesh172@gmail.com",
  phoneDisplay: "+91 95673 14355",
  phoneLink: "tel:+919567314355",
  whatsappNumber: "919567314355",          // digits only, with country code
  githubUrl: "https://github.com/Bineesh627",

  /* ---- hero (top of the home page) ---- */
  hero: {
    greeting: "Hello, I’m",
    roles: ["AI Engineer", "AI Developer", "Python Developer", "Cybersecurity Expert"],  // typed one after another
    description: "AI Engineer with 2 years of freelance experience. I build LLM and RAG assistants, NLP and computer vision models, and the Python backends behind them.",
    image: "assets/img/profile/profile-workmode.webp",
    imageAlt: "Bineesh S — AI Engineer in Work Mode",
    primaryButton: "Get in touch",
    secondaryButton: "View projects"
  },

  /* ---- about section ---- */
  about: {
    title: "About Bineesh S",
    subtitle: "AI Engineer & Python Developer",
    image: "assets/img/profile/profile-pic.webp",
    imageAlt: "Bineesh S — AI Engineer & Python Developer Profile",
    paragraphs: [
      "AI Engineer with 2 years of freelance experience and 31+ projects. I build LLM and RAG assistants, NLP and computer vision models, and the Python backends behind them, using LangChain, PyTorch, TensorFlow and Django.",
      "I have published AI models and datasets on Hugging Face, and I combine AI with full-stack and cybersecurity skills to turn ideas into working products."
    ],
    facts: [
      { label: "Name", value: "Bineesh S" },
      { label: "Work", value: "Independent (Freelancer)" },
      { label: "Role", value: "AI Engineer" },
      { label: "Location", value: "Alappuzha, Kerala, India" }
    ],
    buttonLabel: "Work with me"
  },

  /* ---- compact statistics strip (home page). Values are calculated from your own data:
          projects = number of files in data/projects, domains = distinct project categories,
          technologies = number of skills in skills.js, years = since your earliest entry in experience.js.
          Set `value: "25+"` on any item to override the calculated number. ---- */
  stats: [
    { key: "projects",     label: "Projects Delivered",  icon: "folder-kanban" },
    { key: "domains",      label: "Core Domains",        icon: "layers" },
    { key: "technologies", label: "Technologies",        icon: "code" },
    { key: "years",        label: "Years of Experience", icon: "clock" }
  ],

  /* ---- "Why choose me" progress bars ---- */
  performance: {
    title: "Performance Overview",
    subtitle: "Readings from active client contracts",
    meters: [
      { label: "Core accuracy rating", value: 100 },
      { label: "Security compliance", value: 98 },
      { label: "On-time delivery", value: 95 }
    ]
  },

  /* ---- contact call-to-action (bottom of home page) ----
     Each topic is a quick-pick chip; picking one rewrites the WhatsApp
     message that will be pre-filled. */
  cta: {
    availability: "Open for freelance & contract projects",
    titleStart: "Got an idea?",
    titleHighlight: "Let's build it together.",
    text: "Tell me what you're working on. Pick a topic, review the message below and send it on WhatsApp, or email me if you prefer.",
    topicsLabel: "What's it about?",
    topics: [
      { label: "AI / ML project",  message: "Hi Bineesh, I saw your portfolio and I'd like to discuss an AI / machine learning project." },
      { label: "Website or app",   message: "Hi Bineesh, I saw your portfolio and I'd like to discuss a website or app project." },
      { label: "Consultation",     message: "Hi Bineesh, I saw your portfolio and I'd like to book a quick consultation." },
      { label: "Something else",   message: "Hi Bineesh, I saw your portfolio and would like to connect!" }
    ],
    buttonLabel: "Message on WhatsApp",
    emailLabel: "Send an email",
    previewHint: "This message will be pre-filled in WhatsApp"
  },

  /* ---- footer ---- */
  footer: {
    tagline: "Freelance AI Engineer & Python Developer. Designing high-performance automation agents, advanced machine learning workflows, and custom software architectures.",
    builtWith: "Built with HTML, CSS, JavaScript & Bootstrap"
  },

  /* ---- social links (footer, hero and contact page) ----
     icon: github | linkedin | huggingface | twitter | instagram | whatsapp | mail
           (or any Lucide icon name, see https://lucide.dev/icons) */
  socials: [
    { label: "GitHub",       icon: "github",      url: "https://github.com/Bineesh627" },
    { label: "LinkedIn",     icon: "linkedin",    url: "https://www.linkedin.com/in/bineesh627" },
    { label: "Hugging Face", icon: "huggingface", url: "https://huggingface.co/bineesh627" },
    { label: "Twitter",      icon: "twitter",     url: "https://twitter.com/bineesh627" },
    { label: "Instagram",    icon: "instagram",   url: "https://www.instagram.com/bineesh_s" },
    { label: "WhatsApp",     icon: "whatsapp",    url: "https://wa.me/+919567314355" },
    { label: "Email",        icon: "mail",        url: "mailto:sbineesh172@gmail.com" }
  ],

  /* ---- tabs / filters ---- */
  skillCategories: [                       // key must match "category" in data/skills.js
    { key: "ai",               label: "AI & ML" },
    { key: "backend",          label: "Backend" },
    { key: "cybersecurity",    label: "Cybersecurity" },
    { key: "frontend",         label: "Frontend" },
    { key: "tools",            label: "Tools" },
    { key: "entrepreneurship", label: "Business" }
  ],
  certificationFilters: [                  // key must match an entry of "categories" in data/certifications.js
    { key: "Featured",    label: "Featured" },
    { key: "AI",          label: "AI" },
    { key: "Security",    label: "Security" },
    { key: "Cloud",       label: "Cloud" },
    { key: "Design",      label: "Design" },
    { key: "Soft",        label: "Soft" },
    { key: "Competition", label: "Competition" }
  ]
};
