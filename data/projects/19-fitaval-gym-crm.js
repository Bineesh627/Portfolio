/* Project #19: Fitaval Gym CRM and Admin Platform (web) */
SITE_DATA.projectsData.push({
  id: 19,
  slug: "fitaval-gym-crm",
  category: "CRM",
  categories: ["CRM", "SaaS", "Web Applications"],
  industry: "Fitness",
  status: "MVP",
  challenge: "Gyms usually run member records, attendance, plans, payments and trainer schedules in separate tools. Owners lack a clear picture of the business, the front desk repeats work, and the platform team has no single place to approve gyms, track commissions and handle withdrawals.",
  solution: "I built the Fitaval web platform with React, Vite and Tailwind CSS. After one shared sign-in, gym owners and staff land in the Gym CRM, while super admins get a separate admin panel. Both talk to the live Django REST API with secure token handling, automatic session refresh and role-based routing.",
  features: [
      "<strong>Unified Sign-In Portal:</strong> One login that routes each role to the right app.",
      "<strong>Gym CRM Dashboard:</strong> Key gym metrics at a glance.",
      "<strong>Member Management:</strong> Member records, QR scan check-ins and attendance.",
      "<strong>Plans and Subscriptions:</strong> Create plans and manage the gym's Fitaval subscription.",
      "<strong>Trainers and Gym Profile:</strong> Manage trainers and the gym's public profile.",
      "<strong>Finance and Wallet:</strong> Revenue views, wallet and payouts.",
      "<strong>Super Admin Panel:</strong> Gym approvals, users, commissions, withdrawals and feedback.",
      "<strong>Isolated Apps:</strong> CRM and admin load as separate bundles with their own styling.",
      "<strong>Secure Sessions:</strong> In-memory access tokens, automatic refresh and production configuration guards."
  ],
  /* optional: duration: "4 Months", results: [{ value: "70%", label: "Operational Efficiency" }] */
  title: "Fitaval Gym CRM and Admin Platform",
  description: "A web platform for gyms: a Gym CRM for owners and staff, plus a super-admin panel for approvals, commissions and withdrawals, built with React, Vite and Tailwind CSS on a Django REST API.",
  image: "assets/img/projects/new/cover-fitaval.webp",
  tags: ["React", "Vite", "Tailwind CSS", "Radix UI", "JavaScript", "Django REST Framework"],
  liveUrl: "https://partner.fitaval.com/",
  caseStudyContent: `
<h1>Fitaval Gym CRM: Run the Whole Gym from One Dashboard</h1>
<p>The Fitaval CRM is the web side of the Fitaval platform, currently at MVP stage, that I build as a Software Engineer. Gym owners and staff manage members, attendance, plans, trainers and finances, while super admins oversee gyms, users, commissions and withdrawals.</p>
<h2>Tech Stack</h2>
<p>React 18, Vite, Tailwind CSS and Radix UI, talking to a Django REST Framework API.</p>
`
});
