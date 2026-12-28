/* Project #16: KAIZER LARS — Premium Phone Case E-Commerce Storefront
   caseStudyContent is plain HTML (h1/h2/p/ul/blockquote...). */
SITE_DATA.projectsData.push({
  id: 16,
  slug: "kaizer-lars",
  category: "Websites",
  categories: ["Websites", "E-Commerce"],
  industry: "Retail",
  challenge: "KAIZER LARS is a premium phone case and tech accessory brand. It needed a storefront with a bold, minimal identity in strict black and white, where colour appears only inside the products themselves. The shopping experience still had to be complete, with search, cart, wishlist and account areas, and feel smooth on every device.",
  solution: "I built the store as a single-page application with React and TanStack Start, styled with Tailwind CSS. A monochrome design system with bold typography keeps the look consistent. The home page, shop, collections and product pages are connected through slug-based routing, and predictive search, a cart drawer, a wishlist and an account area complete the shopping flow. It is live on Vercel.",
  features: [
      "<strong>Monochrome Design System:</strong> Black, white and neutral tones only, with bold typography.",
      "<strong>Home Page:</strong> Hero, category cards, trending products with filter tabs and new arrivals.",
      "<strong>Shop and Collections:</strong> Filterable product browsing.",
      "<strong>Product Detail Pages:</strong> Individual pages with slug-based routing.",
      "<strong>Predictive Search:</strong> A search overlay that shows matches as you type.",
      "<strong>Cart Drawer:</strong> Slide-out cart with a live item counter.",
      "<strong>Wishlist:</strong> Save products with a live counter.",
      "<strong>Account Area:</strong> Profile, orders, addresses and wishlist.",
      "<strong>Reviews and Newsletter:</strong> Verified customer reviews and an email sign-up banner."
  ],
  /* optional: duration: "4 Months", results: [{ value: "70%", label: "Operational Efficiency" }] */
  title: "KAIZER LARS — Premium Phone Case E-Commerce Storefront",
  description: "A monochrome luxury e-commerce storefront for phone cases and tech accessories, with predictive search, cart drawer, wishlist, product pages, collections and an account area.",
  image: "assets/img/projects/new/cover-casemark.webp",
  tags: ["TanStack Start", "React", "TypeScript", "Tailwind CSS", "Radix UI", "Zod", "Recharts"],
  githubUrl: "https://github.com/Bineesh627/casemark",
  liveUrl: "https://casemark.vercel.app/",
  caseStudyContent: `
<h1>KAIZER LARS: A Luxury Storefront for Phone Cases</h1>
<p>KAIZER LARS is a premium phone case and tech-accessory brand. This project is a complete single-page storefront with a bold, strictly monochrome visual identity where colour appears only inside the product designs.</p>
<h2>Shopping Experience</h2>
<ul>
<li><strong>Home:</strong> high-impact hero, category feature cards (iPhone, Samsung, accessories), trending products with filter tabs and a brand-philosophy block.</li>
<li><strong>Shop &amp; Collections</strong> pages with product cards and filtering.</li>
<li><strong>Product detail</strong> pages with dynamic slug routing.</li>
<li><strong>Predictive search</strong> overlay that shows matching products as you type.</li>
<li><strong>Cart drawer and wishlist</strong> with live counters in the header.</li>
<li><strong>Account area:</strong> Profile, Orders, Addresses and Wishlist tabs.</li>
<li><strong>Brand Story</strong> page and an announcement bar for shipping offers.</li>
</ul>
<h2>Design System</h2>
<p>Pure white, deep black and neutral grey only; heavy uppercase display type, razor-sharp borders, hover-zoom micro-interactions and glassmorphism for floating panels.</p>
<h2>Tech Stack</h2>
<ul><li>TanStack Start with file-based routing and React Query</li><li>TypeScript, Tailwind CSS and Radix UI components</li><li>React Hook Form with Zod validation, Sonner toasts, Embla carousel</li></ul>
`,
  specs: [
    { label: "Category", value: "E-Commerce Storefront" },
    { label: "Theme", value: "Strict Monochrome" },
    { label: "Frontend", value: "TanStack Start + React" },
    { label: "UI Kit", value: "Radix UI + Tailwind" }
  ],
  gallery: []
});
