/* Project #30: Aptdeal — Rental Website & Team App
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). */
SITE_DATA.projectsData.push({
  id: 30,
  slug: "aptdeal",
  category: "Web Applications",
  industry: "Real Estate / Property Rental",
  status: "In Development",
  challenge: "Renting a home involves tenants, owners, agents and an office team, and each needs different information. Tenants need to know that a listing is real and still available. Owners want their address kept private, and phone numbers should reach only the people who need them. The team also needs one place to manage enquiries, home checks, visits and deals.",
  solution: "I built one system with a public website and separate areas for tenants, owners, agents, the office team and the platform operator. It uses Next.js for the screens, Django for the rules and PostgreSQL for the data. Every home must be checked before it goes public, and the person who added it cannot approve it. Enquiries are matched to suitable homes, assigned to an agent and followed through to a closed deal.",
  features: [
      "<strong>Checked Homes Only:</strong> Each listing shows what was checked and when.",
      "<strong>Search in Your Own Words:</strong> Understands searches like \"2 BHK in Nadakkavu under 16k\".",
      "<strong>Homes, PG, Co-Living and Commercial:</strong> Each type has its own questions and details.",
      "<strong>Eight Roles:</strong> Each role has its own screens and limits, enforced on the server.",
      "<strong>Private by Design:</strong> The exact address opens only after a visit is confirmed, and staff views of phone numbers are recorded.",
      "<strong>Smart Matching:</strong> Homes are scored out of 100 against each enquiry, and the team makes the final choice.",
      "<strong>Works Without Internet:</strong> Agents can record visit results and follow-ups offline, then send them when the connection returns.",
      "<strong>Owner Area:</strong> Owners list a home in five steps, then follow its progress and interest.",
      "<strong>Multi-Company Ready:</strong> Each company's data is kept apart inside the database.",
      "<strong>English and Malayalam:</strong> The main words are available in both languages, on a mobile-friendly design."
  ],
  title: "Aptdeal — Rental Website & Team App",
  description: "A rental website and team app for Kozhikode, Kerala, that takes a home from the owner's first form to the tenant's keys, with homes checked by a person, guided visits and separate screens for every role.",
  image: "assets/img/projects/new/cover-aptdeal.webp",
  tags: ["Next.js", "React", "TypeScript", "Python", "Django", "Django REST Framework", "PostgreSQL", "Docker"],
  caseStudyContent: `
<h1>Aptdeal: From the Owner's First Form to the Tenant's Keys</h1>
<p>Aptdeal is a rental website and team app for Kozhikode, Kerala, with homes checked by a person, guided visits and separate screens for every role.</p>
<h2>What I Built</h2>
<ul>
<li><strong>Public website</strong> where every listing is checked before it is shown.</li>
<li><strong>Separate areas</strong> for tenants, owners, agents, the office team and the platform operator.</li>
<li><strong>Enquiry matching and follow-through</strong> from first enquiry to closed deal.</li>
<li><strong>Privacy controls</strong> for exact addresses and phone numbers.</li>
</ul>
<h2>Tech Stack</h2>
<p>Next.js, React, TypeScript, Python, Django, Django REST Framework, PostgreSQL and Docker.</p>
`
});
