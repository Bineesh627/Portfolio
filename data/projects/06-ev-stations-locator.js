/* Project #6: ev-stations-locator
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). Use ${'$'}{...} only if you need a literal dollar-brace. */
SITE_DATA.projectsData.push({
  id: 6,
  slug: "ev-stations-locator",
  category: "SaaS",
  categories: ["SaaS", "Mobile Apps"],
  industry: "Transport",
  challenge: "Electric vehicle drivers need to find a charger quickly, and they also need the right one. Charger types and power levels differ, prices differ, and a station is useless if it is closed or busy. Information about stations, service centres and showrooms was not available in one simple mobile app.",
  solution: "I built the EV Stations Locator as a Django REST API with an Expo (React Native) TypeScript app. The backend stores stations with their address and map coordinates, operator, opening hours and status, along with the charger types and amenities each station offers. The mobile app lets drivers browse and search stations, and there are separate areas for service centres and showrooms plus an admin panel.",
  features: [
      "<strong>Station Directory:</strong> Station name, operator, status and opening hours in one list.",
      "<strong>Location Data:</strong> Full address with latitude and longitude for each station.",
      "<strong>Charger Types:</strong> Connector types such as Type 2, CCS2 and CHAdeMO with maximum power in kW.",
      "<strong>Pricing and Availability:</strong> Price details and an availability flag for each charger.",
      "<strong>Amenities:</strong> Facilities available at each charging station.",
      "<strong>Service Centres and Showrooms:</strong> Dedicated modules for EV service and showroom listings.",
      "<strong>User Accounts:</strong> Registration and authentication through the users module.",
      "<strong>Cross-Platform App:</strong> One Expo and TypeScript app that runs on Android, iOS and the web.",
      "<strong>Admin Panel:</strong> Content and station management on the Django backend."
  ],
  /* optional: duration: "4 Months", results: [{ value: "70%", label: "Operational Efficiency" }] */
  title: "EV Stations Locator — Charging Point Finder",
  description: "A SaaS mobile product for finding EV charging points, built with React Native (Expo) and TypeScript on a Django REST API, with station search, charger types, amenities, hours and live status.",
  image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
  tags: ["React Native", "Expo", "TypeScript", "Django", "Django REST Framework"],
  githubUrl: "https://github.com/Bineesh627/ev-stations-locator",
  caseStudyContent: `
<h1>EV Stations Locator: Charging Point Map Guide</h1>
<p>A real-time mapping workspace built to reduce range anxiety for EV drivers. Incorporates current coordinates to locate charging outlets, filter by plug categories, and build map route steps.</p>
<h2>The Challenge</h2>
<p>Public charging infrastructure coordinates change frequently, and drivers require filtered views based on connector formats and station availability.</p>
<h2>The Solution</h2>
<p>Integrated Google Maps API with responsive location triggers that fetch nearby markers, display distance profiles, and offer direct driving instructions.</p>
<h2>Key Technical Components</h2>
<ul>
  <li><strong>Map interface:</strong> Responsive coordinate tracking using Google Maps directions layers.</li>
  <li><strong>Hardware filters:</strong> Real-time plugin categorization based on connector variables (CCS, CHAdeMO, Type 2).</li>
  <li><strong>Geolocation lookup:</strong> Instantly pinpoints current client coordinates for quick distance sorting.</li>
</ul>
<blockquote><p>&quot;Integrating responsive plug hardware sorting filters cut charger navigation lookup steps down to a single button press.&quot;</p>
</blockquote>
`,
  specs: [
    {
      label: "RELEASE_MODULE",
      value: "EV_STATIONS_LOCATOR"
    },
    {
      label: "CLASSIFICATION",
      value: "MAPPING_UTILITY"
    },
    {
      label: "API_INTEGRATION",
      value: "Google Maps directions"
    },
    {
      label: "GEOLOCATION",
      value: "Live HTML5 Client"
    }
  ],
  gallery: [
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=600"
  ]
});
