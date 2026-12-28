/* Project #31: Frontier Client Careers CRM — Visa Consultancy Management System
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). Line breaks in challenge / solution are kept. */
SITE_DATA.projectsData.push({
  id: 31,
  slug: "frontier-client-careers-crm",
  category: "CRM",
  categories: ["CRM", "Web Applications"],
  industry: "Travel, Immigration & Visa Consultancy",
  status: "Deployment-Ready",
  challenge: `Visa consultancy businesses handle a large volume of customer enquiries, follow-ups, passport details, visa applications, supporting documents and payments.

Managing these operations through spreadsheets, manual communication and disconnected systems creates several challenges:

• Customer enquiries and follow-ups are difficult to track.
• Sales teams need visibility into their assigned leads and performance.
• Processing teams need secure access to customer documents.
• Payment collections, refunds and outstanding balances require accurate tracking.
• Customer conversations across WhatsApp and email can become fragmented.
• Management needs a centralised view of business operations and employee activities.

The business needed a unified platform to manage the entire customer lifecycle, from the initial enquiry to client processing and financial tracking.`,
  solution: `I built Frontier Client Careers CRM, a centralised business management platform designed specifically for visa consultancy operations.

The application uses Node.js and Express for backend operations, SQLite for structured data management, and HTML, CSS and Vanilla JavaScript for the frontend.

The platform provides a role-based workspace where administrators, marketers, sales officers and processing team members can manage their respective responsibilities.

It brings lead acquisition, customer management, sales pipelines, document handling, financial operations and communication into a single system.`,
  features: [
      "<strong>Lead Management:</strong> Centralised customer records with lead stages, follow-up tracking, assignments, duplicate detection and re-enquiry history.",
      "<strong>Sales Pipeline:</strong> Visual pipeline management to track enquiries, sales progress and assigned sales representatives.",
      "<strong>Role-Based Access Control:</strong> Separate permissions for administrators, marketers, sales officers and processing team members.",
      "<strong>Visa Document Management:</strong> Secure client document storage, passport information management, document uploads and processing team handovers.",
      "<strong>Payment &amp; Refund Management:</strong> Track customer payments, refunds, outstanding balances and employee collections.",
      "<strong>Invoice Generation:</strong> Generate customer invoices with configurable company information, financial details and VAT.",
      "<strong>WhatsApp Integration:</strong> Meta WhatsApp Cloud API integration for sending and receiving customer messages through the CRM.",
      "<strong>Email Integration:</strong> SMTP-based email sending and IMAP-based incoming email synchronisation.",
      "<strong>Meta Lead Integration:</strong> Automatically capture Facebook and Instagram advertising leads through Meta webhooks.",
      "<strong>Google Sheets Synchronisation:</strong> Automatically import new spreadsheet enquiries into the CRM.",
      "<strong>Analytics &amp; Reporting:</strong> Monitor sales performance, lead sources, collections, employee activities and business operations.",
      "<strong>Backup &amp; Restore:</strong> Full backup functionality covering customer data, invoices, payments and uploaded documents."
  ],
  resultsTitle: "Project Highlights",
  results: [
      { value: "4", label: "User roles" },
      { value: "10+", label: "Core business capabilities" },
      { value: "3", label: "Lead acquisition channels" },
      { value: "1", label: "Unified management platform" }
  ],
  coreAchievement: "Bringing lead acquisition, customer relationship management, visa processing, financial operations and multi-channel communication together in one specialised business management platform.",
  title: "Frontier Client Careers CRM: An All-in-One Visa Consultancy Management System",
  description: "A custom-built CRM web application for visa consultancy businesses, combining lead management, sales tracking, visa document processing, payments, invoicing and customer communication in one platform.",
  image: "assets/img/projects/new/cover-frontier-crm.webp",
  tags: ["Node.js", "Express 5", "SQLite", "HTML5", "CSS3", "JavaScript", "Meta Graph API", "WhatsApp Cloud API", "Nodemailer", "IMAPFlow", "Multer"],
  caseStudyContent: `
<h1>Frontier Client Careers CRM: Visa Consultancy Management in One Place</h1>
<p>Frontier Client Careers CRM is a custom-built web application that takes a visa consultancy's customers from first enquiry to client processing and financial tracking.</p>
<h2>What I Built</h2>
<ul>
<li><strong>Lead management and sales pipeline</strong> with duplicate detection and follow-up tracking.</li>
<li><strong>Role-based workspaces</strong> for administrators, marketers, sales officers and processing staff.</li>
<li><strong>Visa documents, payments, refunds and invoices</strong> linked to customer records.</li>
<li><strong>WhatsApp, email, Meta lead and Google Sheets integrations.</strong></li>
</ul>
<h2>Tech Stack</h2>
<p>Node.js, Express 5, SQLite, HTML5, CSS3, JavaScript, Meta Graph API, WhatsApp Cloud API, Nodemailer, IMAPFlow and Multer.</p>
`
});
