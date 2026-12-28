/* Project #29: Core Field CRM — Field Service Management Platform
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). */
SITE_DATA.projectsData.push({
  id: 29,
  slug: "core-field-crm",
  category: "SaaS",
  categories: ["SaaS", "CRM", "Web Applications"],
  industry: "Field Service Management",
  status: "In Development",
  challenge: "Service businesses have to follow each piece of work from the first enquiry to the final payment. The office, field staff and customers each need a different view of it. Field staff may lose signal in the middle of a job, and their work must not be lost or recorded twice. Because many companies share one platform, each company's data also has to stay completely separate.",
  solution: "I built Core Field CRM with three connected apps: an admin dashboard for the office, an installable offline-first app for field staff and a portal for customers. All three run on a NestJS and PostgreSQL backend, where the database itself enforces the separation between companies. Each company chooses its business type at signup and switches optional features on or off.",
  features: [
      "<strong>Multi-Tenant Security:</strong> Row-level security in the database and role-based access control.",
      "<strong>CRM and Assets:</strong> Leads, follow-ups, customers, sites and serviced equipment.",
      "<strong>Jobs and Workflows:</strong> Configurable job types, statuses and checklist forms.",
      "<strong>Dispatch and Scheduling:</strong> Dispatch board, calendar, map, shifts and leave, with double-booking prevented.",
      "<strong>Offline Field App:</strong> Checklists, readings, photos, signatures and equipment scanning, synced when the connection returns.",
      "<strong>Customer Portal:</strong> Password-free secure links for job progress, work reports and approvals.",
      "<strong>Commercial Operations:</strong> Quotations, service contracts, SLA tracking, inventory, purchase orders, invoices and payment records.",
      "<strong>WhatsApp and AI (in testing):</strong> Customer messaging and AI suggestions that change nothing until a person approves them.",
      "<strong>Business-Type Setup:</strong> A starter workflow and a matching set of features for each company.",
      "<strong>Bilingual Interface:</strong> English and Arabic with right-to-left layout, plus dark and light themes."
  ],
  title: "Core Field CRM: Field Service Management Platform",
  description: "A multi-tenant platform for service businesses that brings leads, jobs, scheduling, offline field work, customer approvals and invoicing into one system, in English and Arabic.",
  image: "assets/img/projects/new/cover-core-field-crm.webp",
  tags: ["React", "TypeScript", "Vite", "NestJS", "PostgreSQL", "Redis", "BullMQ", "Docker", "WhatsApp Cloud API", "Claude API"],
  caseStudyContent: `
<h1>Core Field CRM: Field Service from Enquiry to Payment</h1>
<p>Core Field CRM is a multi-tenant platform that brings a service business's leads, jobs, scheduling, field work, customer approvals and invoicing into one system.</p>
<h2>What I Built</h2>
<ul>
<li><strong>Admin dashboard</strong> for the office.</li>
<li><strong>Installable offline-first app</strong> for field staff.</li>
<li><strong>Customer portal</strong> with secure links for progress, reports and approvals.</li>
<li><strong>NestJS and PostgreSQL backend</strong> where the database enforces the separation between companies.</li>
</ul>
<h2>Tech Stack</h2>
<p>React, TypeScript, Vite, NestJS, PostgreSQL, Redis, BullMQ, Docker, the WhatsApp Cloud API and the Claude API.</p>
`
});
