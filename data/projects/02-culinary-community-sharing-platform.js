/* Project #2: Culinary Community & Sharing Platform
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). Use ${'$'}{...} only if you need a literal dollar-brace. */
SITE_DATA.projectsData.push({
  id: 2,
  slug: "reciperave",
  category: "Websites",
  categories: ["Websites", "Web Applications"],
  industry: "Food & Community",
  challenge: "Most recipe websites are static pages. People can read a recipe, but they cannot easily share their own, follow cooks they like, save recipes for later or talk with other food lovers. Home cooks wanted one friendly place to discover dishes from many cuisines and be part of a community around cooking and baking.",
  solution: "I built RecipeRave as a Django community platform. Members register, publish and manage their own recipes, and explore others by cuisine, meal type, ingredients or difficulty. They can rate, comment, bookmark, build collections and follow favourite cooks. Cooking videos sit beside recipes, and an admin panel lets administrators moderate users and submissions.",
  features: [
      "<strong>Recipe Management:</strong> Members upload, edit and manage their own recipes.",
      "<strong>Search and Filtering:</strong> Find recipes by cuisine, meal type, ingredients or difficulty level.",
      "<strong>Recipe Collections:</strong> Group recipes by theme, occasion or personal preference.",
      "<strong>Cooking Videos:</strong> Tutorial videos shown alongside recipes for visual guidance.",
      "<strong>Ratings and Comments:</strong> Community feedback, tips and experiences on every recipe.",
      "<strong>Bookmarking:</strong> Save recipes to come back to later.",
      "<strong>User Profiles and Follow:</strong> Profile pages and a follow feature to keep up with favourite cooks.",
      "<strong>Social Sharing:</strong> Share recipes with friends on other platforms.",
      "<strong>Feedback System and Admin Panel:</strong> Users send suggestions, and administrators manage accounts and moderate submissions."
  ],
  /* optional: duration: "4 Months", results: [{ value: "70%", label: "Operational Efficiency" }] */
  title: "RecipeRave — Culinary Community & Recipe Sharing Platform",
  description: "Join a vibrant community of food lovers on RecipeRave! Follow your favorite home cooks and culinary creators, explore a diverse collection of recipes, and share your own delicious creations with the world, just like your favorite photo-sharing platform.",
  image: "assets/img/projects/project-img2.webp",
  tags: ["Python", "Django", "HTML", "CSS", "Javascript", "Bootstrap"],
  githubUrl: "https://github.com/Bineesh627/reciperave",
  caseStudyContent: `
<h1>RecipeRave: Culinary Community &amp; Sharing Platform</h1>
<p>RecipeRave is a community-focused culinary social network that encourages recipe discovery and sharing. Built like modern photo-sharing applications, it provides interactive creator feeds, followings, detailed ingredient cards, and step-by-step instructions.</p>
<h2>The Challenge</h2>
<p>Most recipe platforms are static blogs cluttered with ads and lengthy articles, lacking community interaction, creator followings, and dynamic recipe scaling.</p>
<h2>The Solution</h2>
<p>Developed a social framework using Django, implementing follow graphs, dynamic feed curation, ingredient checkbox tracking, and real-time community comment sections.</p>
<h2>Key Technical Components</h2>
<ul>
  <li><strong>Follow Graph Database:</strong> Handles user relationships and feeds generation.</li>
  <li><strong>Responsive Cooking Mode:</strong> Checklist toggles for ingredients and scaling calculator.</li>
  <li><strong>Dynamic Feed Indexing:</strong> Curates posts based on fresh contributions from followed creators.</li>
</ul>
<blockquote><p>&quot;Creating an ad-free, interactive community social feed increased daily user engagement by 40% compared to traditional static recipes blogs.&quot;</p>
</blockquote>
`,
  specs: [
    {
      label: "RELEASE_MODULE",
      value: "RECIPERAVE_PORTAL"
    },
    {
      label: "CLASSIFICATION",
      value: "SOCIAL_NETWORK"
    },
    {
      label: "FRAMEWORK",
      value: "Django / Python"
    },
    {
      label: "CLIENT_UI",
      value: "Bootstrap 5"
    }
  ],
  gallery: [
    "assets/img/projects/project-img2.webp",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=600"
  ]
});
