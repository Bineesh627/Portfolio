/* Project #28: Outreach — Email Outreach & Lead Management Platform
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). */
SITE_DATA.projectsData.push({
  id: 28,
  slug: "outreach",
  category: "Web Applications",
  categories: ["Web Applications", "CRM", "AI Automation"],
  industry: "Sales & Marketing",
  status: "In Development",
  challenge: "Small teams and freelancers often run outreach across a spreadsheet, a mailbox and a separate quotation tool, so leads get lost and follow-ups are missed. Bulk sending adds its own risks: hitting mailbox limits, emailing people who have unsubscribed, or chasing someone who has already replied. The app had to make outreach organised and personal while keeping the sender in control.",
  solution: "I built a full-stack web app with a Next.js frontend, an Express API and a Supabase database. It covers the whole journey: import leads, write an email, run a campaign, answer replies and send a quotation. Campaigns run from a database-backed queue, so sending can resume after a server restart. Daily limits, sending hours and unsubscribe checks are built in, and optional AI tools help with drafting.",
  features: [
      "<strong>Lead Pipeline:</strong> A drag-and-drop board with tags, custom fields, and CSV import and export.",
      "<strong>Paced Campaigns:</strong> Random gaps between emails, daily limits, chosen sending hours, and pause and resume.",
      "<strong>Automatic Follow-Ups:</strong> Timed sequences that stop when a lead replies.",
      "<strong>Pre-Send Check:</strong> Flags broken links, missing details and spam-like wording before sending.",
      "<strong>Email Designs and Templates:</strong> Nine designs and ready-made templates with a live preview.",
      "<strong>Reply Inbox:</strong> Detects replies and bounces, with conversations read and answered in the app.",
      "<strong>PDF Quotations:</strong> Create, download and email branded quotations from a lead's record.",
      "<strong>AI Writing Help:</strong> Claude drafts emails, subject lines and replies, and nothing is sent without the user's approval.",
      "<strong>Analytics and A/B Testing:</strong> Tracks sends, replies and bounces, and compares two subject lines.",
      "<strong>Connections:</strong> Works with Gmail, Outlook and other mail services, plus webhooks and an API for adding leads."
  ],
  title: "Outreach — Email Outreach & Lead Management Platform",
  description: "A focused web app for personalised email outreach, with lead management, paced campaigns, automatic follow-ups, a reply inbox and PDF quotations in one place.",
  image: "assets/img/projects/new/cover-outreach.webp",
  tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Supabase", "Claude API"],
  caseStudyContent: `
<h1>Outreach: Email Outreach and Lead Management</h1>
<p>Outreach is a web app for personalised email outreach that keeps leads, campaigns, replies and quotations in one place.</p>
<h2>What I Built</h2>
<ul>
<li><strong>Lead pipeline</strong> with tags, custom fields and CSV import and export.</li>
<li><strong>Paced campaigns and automatic follow-ups</strong> from a database-backed queue.</li>
<li><strong>Reply inbox and PDF quotations</strong> linked to each lead.</li>
<li><strong>Optional AI writing help</strong>, with nothing sent without the user's approval.</li>
</ul>
<h2>Tech Stack</h2>
<p>Next.js, React, TypeScript, Tailwind CSS, Node.js, Express, Supabase and the Claude API.</p>
`
});
