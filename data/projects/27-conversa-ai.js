/* Project #27: Conversa AI — WhatsApp Sales and Support Platform
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). */
SITE_DATA.projectsData.push({
  id: 27,
  slug: "conversa-ai",
  category: "Web Applications",
  categories: ["Web Applications", "AI Automation", "CRM"],
  industry: "Business Messaging and CRM",
  status: "Pre-launch",
  challenge: "A business that sells and supports customers on WhatsApp has to keep track of chats, leads, follow-ups and broadcasts, often across separate tools. Replies must arrive in order and never be sent twice. AI answers need to stay within what the business actually says, and hand over to a person when they should. Customer data and access keys also need to be protected.",
  solution: "I built Conversa AI as a single installation for each business, with a Django backend and a Next.js frontend. It brings together a shared inbox, contacts, lead pipelines, campaigns, message templates, automations and an AI assistant. Eleven background workflows handle incoming messages, voice notes, classification, lead qualification, human handover, follow-ups and campaigns. A built-in simulator stands in for WhatsApp and the AI providers, so the system can be tested without them.",
  features: [
      "<strong>Team Inbox:</strong> WhatsApp conversations with live updates, notes, quick replies and search.",
      "<strong>AI Assistant:</strong> Answers from uploaded files, pages and FAQs, and hands over to a person.",
      "<strong>Hybrid Search:</strong> Combines vector embeddings with full-text search and merges both rankings to find the right answer.",
      "<strong>Choice of AI Models:</strong> A separate company and model for chat, voice notes, photos and documents, with cost tracking.",
      "<strong>Leads and Contacts:</strong> Pipelines, lead qualification, consent records, and import and export.",
      "<strong>Campaigns and Templates:</strong> Audience segments, broadcasts and WhatsApp message templates.",
      "<strong>Automations:</strong> Rules the business creates for itself, plus follow-up reminders.",
      "<strong>Reliable Messaging:</strong> Messages go out in order for each conversation, with safeguards against double sending.",
      "<strong>Automated Tests:</strong> 570+ tests cover the backend, run against simulated WhatsApp and AI services.",
      "<strong>Security:</strong> Two-factor sign-in, encrypted keys, a sealed audit log and file virus scanning.",
      "<strong>Analytics:</strong> Reports on activity, AI usage and costs.",
      "<strong>Works on Phone and Computer:</strong> Light and dark themes, with accessibility checks."
  ],
  title: "Conversa AI — WhatsApp Sales and Support Platform with an AI Assistant",
  description: "A self-contained platform that lets a business run its WhatsApp conversations, leads, campaigns and automations in one place, with an AI assistant that answers from the business's own knowledge.",
  image: "assets/img/projects/new/cover-conversa-ai.webp",
  tags: ["Python", "Django", "PostgreSQL with pgvector", "Redis", "Celery", "Next.js", "React", "TypeScript", "Tailwind CSS", "Docker"],
  caseStudyContent: `
<h1>Conversa AI: WhatsApp Sales and Support with an AI Assistant</h1>
<p>Conversa AI is a self-contained platform for running a business's WhatsApp conversations, leads, campaigns and automations in one place. It is installed once for each business.</p>
<h2>What I Built</h2>
<ul>
<li><strong>Shared inbox, contacts and lead pipelines</strong> with campaigns, message templates and automations.</li>
<li><strong>AI assistant</strong> that answers from the business's own knowledge and hands over to a person.</li>
<li><strong>Eleven background workflows</strong> for incoming messages, voice notes, classification, lead qualification, human handover, follow-ups and campaigns.</li>
<li><strong>Hybrid search</strong> that combines pgvector embeddings with full-text search and merges both rankings.</li>
<li><strong>570+ automated tests</strong> covering the backend.</li>
<li><strong>Built-in simulator</strong> that stands in for WhatsApp and the AI providers during testing.</li>
</ul>
<h2>Tech Stack</h2>
<p>Python, Django, PostgreSQL with pgvector, Redis, Celery, Next.js, React, TypeScript, Tailwind CSS and Docker.</p>
`
});
