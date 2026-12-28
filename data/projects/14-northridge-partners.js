/* Project #14: Northridge Partners — Strategic Talent Landing Site
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). */
SITE_DATA.projectsData.push({
  id: 14,
  slug: "northridge-partners",
  category: "Websites",
  categories: ["Websites", "Company Website"],
  industry: "Recruitment",
  challenge: "Northridge Partners offers talent and hiring solutions, and it needed a landing page that looks professional and explains the offer quickly. Hiring managers should understand what the firm does, see proof, and be able to start a conversation in a click. The client also wanted to change wording later without a developer.",
  solution: "I built the landing page with React and Vite, using Bootstrap 5 for a desktop-first layout that stays fully responsive. Each section is its own component, and all the text, statistics and menu links live in one content file, so updates are quick. A custom hook handles smooth scrolling and the active menu highlight, and the site deploys directly to Vercel.",
  features: [
      "<strong>Hero Section:</strong> A strong headline with key statistics.",
      "<strong>Solutions, Process and Industries:</strong> Sections that explain what the firm offers and how it works.",
      "<strong>Social Proof:</strong> Trusted-by logos, impact figures, case studies and testimonials.",
      "<strong>Contact Call to Action:</strong> Opens a ready hiring email with one click.",
      "<strong>Single Content File:</strong> All copy, stats and menu links edited in one place.",
      "<strong>Smooth Navigation:</strong> Custom hook for scrolling, active menu item and closing the mobile menu.",
      "<strong>Responsive Layout:</strong> Desktop-first design that adapts to tablet and mobile.",
      "<strong>Simple Deployment:</strong> Detected automatically by Vercel."
  ],
  /* optional: duration: "4 Months", results: [{ value: "70%", label: "Operational Efficiency" }] */
  title: "Northridge Partners — Strategic Talent Landing Site",
  description: "A desktop-first, fully responsive React landing page for Northridge Partners, a strategic talent and recruitment partner, with a data-driven content file so copy can be edited without touching components.",
  image: "assets/img/projects/new/northridge-hero.webp",
  tags: ["React", "Vite", "Bootstrap 5", "Bootstrap Icons", "JavaScript", "Vercel"],
  githubUrl: "https://github.com/Bineesh627/NorthRidgePartner",
  liveUrl: "https://www.northridgepartner.com/",
  caseStudyContent: `
<h1>Northridge Partners: A Strategic Talent Partner Website</h1>
<p>Northridge Partners connects companies in IT, Fintech, BFSI and startups with specialist talent. I built a clean, credible landing page that explains the offer, shows the process and gets hiring managers to start a conversation.</p>
<h2>Page Structure</h2>
<ul>
<li><strong>Hero</strong> with headline stats: specialist talent, data-driven hiring and a long-term partnership approach.</li>
<li><strong>Solutions, Lines of business, Process, Industries</strong> and <strong>Why Choose Us</strong> sections.</li>
<li><strong>Trusted by, Impact, Case Studies</strong> and <strong>Testimonials</strong> for social proof.</li>
<li><strong>HerAmbition</strong> partner section and a <strong>Contact CTA</strong> that opens a pre-filled hiring-requirement email.</li>
</ul>
<h2>Easy to Maintain</h2>
<p>All copy, navigation links, stats and call-to-action text live in a single <code>content.js</code> data file, one component per section, and brand colours are CSS variables. The client can update the site without touching component code.</p>
<h2>Engineering Details</h2>
<ul>
<li>Custom <code>useSectionNav</code> hook for smooth scrolling, active menu highlighting and mobile menu closing.</li>
<li>Fully responsive Bootstrap 5 layout with Bootstrap Icons.</li>
<li>Vite build, deployed on Vercel.</li>
</ul>
`,
  specs: [
    { label: "Category", value: "Corporate Landing Page" },
    { label: "Sectors", value: "IT · Fintech · BFSI · Startups" },
    { label: "Frontend", value: "React + Vite + Bootstrap" },
    { label: "Content", value: "Single data file" }
  ],
  gallery: [
    "assets/img/projects/new/northridge-hero.webp",
    "assets/img/projects/new/northridge-industry-1.webp",
    "assets/img/projects/new/northridge-industry-2.webp",
    "assets/img/projects/new/northridge-industry-3.webp",
    "assets/img/projects/new/northridge-herambition.webp"
]
});
