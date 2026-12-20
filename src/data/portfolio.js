export const SITE = {
  brand: "ByMohammadTahir",
  shortMark: "MT",
  name: "Mo. Tahir Kalaiwala",
  role: "Front-End Developer",
  tagline: "AI-assisted development · Interactive web experiences",
  summary:
    "Front-End Developer with 4 years of experience building responsive websites, e-commerce experiences and interactive interfaces. Skilled in translating Figma designs into maintainable, production-oriented websites using modern JavaScript and CMS platforms. Experienced in AI-assisted development, debugging and workflow automation.",
  location: "Surat, Gujarat, India",
  timezoneLabel: "IST · India",
  availability: "Open to remote, freelance & contract",
  availabilityShort: "Available for work",
  phone: "+91 6355744550",
  phoneHref: "tel:+916355744550",
  email: "kalaiwalatahir@gmail.com",
  emailHref: "mailto:kalaiwalatahir@gmail.com",
  whatsappHref:
    "https://wa.me/916355744550?text=Hi%20ByMohammadTahir,%20I%20am%20interested%20in%20your%20web%20design%20and%20development%20services.",
  linkedinHref: "https://www.linkedin.com/in/mo-tahir-kalaiwala-0519ab1b5/",
  githubHref: "https://github.com/albatrossthetahir",
  githubHandle: "albatrossthetahir",
  resumeHref: "/Mo-Tahir-Kalaiwala-Resume.pdf",
  resumeFilename: "Mo-Tahir-Kalaiwala-Resume.pdf",
  languages: ["Gujarati", "Hindi", "English"],
  fallbackOrigin: "https://bymohammadtahir.vercel.app",
};

export const NAV_LINKS = [
  { name: "Work", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

export const PROJECT_CATEGORIES = [
  "All",
  "UI/UX Figma",
  "Figma To HTML",
  "Elementor",
  "Webflow",
  "Framer",
  "ReactJS/NextJS",
];

export const PROJECTS = [
  {
    id: 1,
    slug: "vitacare-physio",
    index: "01",
    title: "Vitacare Physio & Rehab",
    shortTitle: "Vitacare Physio",
    headline: "Clear, patient-first clinic site",
    headlineAccent: "for an Australian rehab practice",
    client: "Vitacare Physio & Rehab",
    category: "Elementor",
    platformLabel: "WordPress • Elementor",
    region: "Australia",
    year: "2024",
    url: "https://vitacarephysio.com.au",
    actionLabel: "Visit live site",
    actionDomain: "vitacarephysio.com.au",
    tags: ["WordPress", "Elementor", "Responsive Design", "Healthcare"],
    summary:
      "Custom WordPress and Elementor website for an Australian physiotherapy and rehabilitation practice, crafted for clear service navigation, appointment accessibility, and mobile-first performance.",
    image: "/slide-1.jpg",
    tint: "#e9efe9",
    outcomes: [
      { label: "Focus", value: "Service clarity & booking flow" },
      { label: "Platform", value: "WordPress + Elementor" },
      { label: "Viewport Coverage", value: "320px mobile to desktop" },
    ],
    highlights: [
      "Structured service pages so patients can immediately identify the right treatment path.",
      "Accessible appointment calls-to-action kept prominent on mobile and desktop screens.",
      "Built in Elementor with clean reusable sections for easy ongoing content updates by the clinic team.",
    ],
    process: [
      {
        step: "01",
        title: "Structure & Content Hierarchy",
        detail: "Mapped core physiotherapy services, team details, and patient contact touchpoints into a scannable sitemap.",
      },
      {
        step: "02",
        title: "Responsive Layout Build",
        detail: "Crafted modular Elementor sections with calm spacing, readable typography, and consistent visual rhythm.",
      },
      {
        step: "03",
        title: "Cross-Device Verification",
        detail: "Tested navigation, appointment buttons, and layout alignment across phones, tablets, and wide desktops.",
      },
    ],
  },
  {
    id: 2,
    slug: "quasar-systems",
    index: "02",
    title: "Quasar Systems",
    shortTitle: "Quasar Systems",
    headline: "High-contrast product storytelling",
    headlineAccent: "for capital management software",
    client: "Quasar Systems",
    category: "Webflow",
    platformLabel: "Webflow",
    region: "Tech / Fintech",
    year: "2024",
    url: "https://www.quasarsystems.tech/",
    actionLabel: "Visit live site",
    actionDomain: "quasarsystems.tech",
    tags: ["Webflow", "Custom Interactions", "Fintech / Tech", "Responsive UI"],
    summary:
      "High-contrast Webflow website for Quasar Systems, an automated capital management software platform, designed with sleek product storytelling, clear pricing tiers, and fluid desktop-to-mobile layouts.",
    image: "/history-work.jpg",
    tint: "#e8ecf2",
    outcomes: [
      { label: "Focus", value: "Product storytelling & pricing" },
      { label: "Platform", value: "Webflow + custom motion" },
      { label: "Experience", value: "Fluid desktop-to-mobile UI" },
    ],
    highlights: [
      "Sharp typographic hierarchy that translates complex fintech automation into concise value blocks.",
      "Clear pricing tier comparison structured for rapid evaluation by technical buyers.",
      "Smooth Webflow interactions calibrated for crisp performance across modern browsers.",
    ],
    process: [
      {
        step: "01",
        title: "Product Positioning",
        detail: "Ordered hero messaging, feature sections, and pricing tiers to mirror how buyers evaluate SaaS tooling.",
      },
      {
        step: "02",
        title: "Webflow Implementation",
        detail: "Translated the visual system into clean Webflow classes, responsive grids, and subtle hover interactions.",
      },
      {
        step: "03",
        title: "QA & Launch Readiness",
        detail: "Checked contrast, mobile breakpoints, and interactive smoothness ahead of live launch.",
      },
    ],
  },
  {
    id: 3,
    slug: "mint-internationals",
    index: "03",
    title: "Mint Internationals UI/UX",
    shortTitle: "Mint Internationals",
    headline: "Structured web design system",
    headlineAccent: "crafted from the ground up in Figma",
    client: "Mint Internationals",
    category: "UI/UX Figma",
    platformLabel: "Figma • UI/UX Design",
    region: "Web Concept",
    year: "2024",
    url: "https://www.figma.com/design/3fJAtdGF5NafomcujpY2E3/mintinternationals?node-id=0-1&p=f&t=q6AG6uOjAJ2ZMn9S-0",
    actionLabel: "View Figma file",
    actionDomain: "figma.com",
    tags: ["Figma", "UI/UX Design", "Web Design", "Layout System"],
    summary:
      "UI/UX web design concept created in Figma for Mint Internationals, featuring clean visual hierarchy, structured content sections, and responsive layout framing.",
    image: "/about-us.jpg",
    tint: "#f2ece4",
    outcomes: [
      { label: "Deliverable", value: "Complete Figma UI/UX concept" },
      { label: "Discipline", value: "Visual hierarchy & grid system" },
      { label: "Handoff", value: "Developer-ready layout framing" },
    ],
    highlights: [
      "Balanced grid composition with generous breathing room and consistent spacing cadence.",
      "Clearly defined section transitions guiding visitors from brand overview to inquiry.",
      "Organized Figma frames structured for smooth handoff into HTML, Webflow, or Next.js.",
    ],
    process: [
      {
        step: "01",
        title: "Information Architecture",
        detail: "Defined content sections and visual anchors so every page band carries a single clear purpose.",
      },
      {
        step: "02",
        title: "UI Framing & Typography",
        detail: "Established clean heading scales, card styles, and balanced whitespace throughout the Figma file.",
      },
      {
        step: "03",
        title: "Responsive Grid Alignment",
        detail: "Prepared layout structure with clear column rules to translate reliably across screen sizes.",
      },
    ],
  },
  {
    id: 4,
    slug: "landing-page-concept",
    index: "04",
    title: "Landing Page UI/UX Concept",
    shortTitle: "Landing Page Concept",
    headline: "Conversion-focused landing UI",
    headlineAccent: "designed with clean component rhythm",
    client: "Concept Exploration",
    category: "UI/UX Figma",
    platformLabel: "Figma • UI/UX Design",
    region: "Landing Page",
    year: "2024",
    url: "https://www.figma.com/design/48ecmLkaK9CEbPIrzPS6LF/Landing-page--Copy-?node-id=0-1&p=f&t=VVGFb9ybGVkhoHUE-0",
    actionLabel: "View Figma file",
    actionDomain: "figma.com",
    tags: ["Figma", "Landing Page", "UI/UX Design", "Visual Design"],
    summary:
      "Modern landing page UI/UX crafted in Figma with conversion-oriented hero styling, clean component spacing, and clear call-to-action sections.",
    image: "/slide-1.jpg",
    tint: "#eeeaf4",
    outcomes: [
      { label: "Deliverable", value: "High-fidelity landing page UI" },
      { label: "Focus", value: "Hero clarity & CTA flow" },
      { label: "Tooling", value: "Figma component framing" },
    ],
    highlights: [
      "Strong above-the-fold composition directing immediate attention to the primary action.",
      "Reusable card and band spacing tuned for rapid visual scanning.",
      "Balanced visual contrast between headings, body copy, and conversion prompts.",
    ],
    process: [
      {
        step: "01",
        title: "Hero & CTA Strategy",
        detail: "Anchored the top fold around a clear value proposition and friction-free primary action.",
      },
      {
        step: "02",
        title: "Component System",
        detail: "Aligned paddings, borders, typography scales, and button treatments across every band.",
      },
      {
        step: "03",
        title: "Visual Polish",
        detail: "Refined visual rhythm and hierarchy so the entire page flows smoothly from intro to close.",
      },
    ],
  },
  {
    id: 5,
    slug: "naqsh-e-pairahan",
    index: "05",
    title: "Naqsh e Pairahan",
    shortTitle: "Naqsh e Pairahan",
    headline: "Editorial brand & storefront UI",
    headlineAccent: "designed in Figma for Naqsh e Pairahan",
    client: "Naqsh e Pairahan",
    category: "UI/UX Figma",
    platformLabel: "Figma • UI/UX Design",
    region: "Brand & Web Design",
    year: "2024",
    url: "https://www.figma.com/design/H1ZD2bz9qhnL5MaKV86pL8/Naqsh-e-pairahan?node-id=0-1&t=0W8sEgUteZUxfHH2-0",
    actionLabel: "View Figma file",
    actionDomain: "figma.com",
    tags: ["Figma", "UI/UX Design", "Brand Web Design", "Visual System"],
    summary:
      "UI/UX web design created in Figma for Naqsh e Pairahan, pairing refined editorial hierarchy and structured section layouts for a memorable, modern brand presence.",
    image: "/about-us.jpg",
    tint: "#f4ebe6",
    outcomes: [
      { label: "Deliverable", value: "Figma UI/UX design file" },
      { label: "Focus", value: "Brand storytelling & layout" },
      { label: "Handoff", value: "Ready for responsive build" },
    ],
    highlights: [
      "Crafted visual hierarchy and spacing cadence tailored to highlight the Naqsh e Pairahan brand identity.",
      "Clean, organized Figma sections structured for intuitive browsing across key pages.",
      "Prepared with consistent layout framing for smooth handoff into development.",
    ],
    process: [
      {
        step: "01",
        title: "Brand Direction & Structure",
        detail: "Organized page flow and focal points to showcase Naqsh e Pairahan with calm editorial clarity.",
      },
      {
        step: "02",
        title: "UI Design in Figma",
        detail: "Built cohesive typography scales, imagery framing, and balanced section spacing across the canvas.",
      },
      {
        step: "03",
        title: "Handoff Readiness",
        detail: "Kept frames and visual styling clean so the design translates faithfully into responsive code.",
      },
    ],
  },
];

export const SERVICES = [
  {
    number: "01",
    name: "Responsive Web & E-Commerce",
    tag: "WordPress · Webflow · Shopify",
    description:
      "Building responsive websites, landing pages, and custom Shopify Liquid sections tailored for conversion and mobile-first speed.",
  },
  {
    number: "02",
    name: "Figma to Production UI",
    tag: "Figma · React · Next.js · Tailwind",
    description:
      "Translating Figma designs into reusable, maintainable components with crisp typography, shadcn/ui, and smooth CSS/GSAP motion.",
  },
  {
    number: "03",
    name: "Interactive & AI-Assisted Builds",
    tag: "JavaScript · GSAP · AI Workflows",
    description:
      "Accelerating prototyping, debugging, cross-browser fixes, and interactive sliders with modern JS and reviewed AI coding workflows.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Specs",
    summary: "Understanding audience, project goals, wireframes, and performance requirements.",
    deliverables: "Brief · Sitemap · Scope",
  },
  {
    step: "02",
    title: "Pixel-Perfect UI",
    summary: "Coding from Figma with exact responsive typography, micro-interactions, and component modularity.",
    deliverables: "Figma · Tokens · Components",
  },
  {
    step: "03",
    title: "Cross-Device Testing",
    summary: "Testing across real mobile, tablet, and desktop viewports to ensure zero layout breakages.",
    deliverables: "320px–4K · QA · Speed",
  },
  {
    step: "04",
    title: "Deploy & Support",
    summary: "Deploying on Vercel/Netlify with custom domains, SSL, and post-launch maintenance.",
    deliverables: "Launch · SSL · Handover",
  },
];

export const STATS = [
  { value: "4+", label: "Years of experience", note: "Since 2020" },
  { value: "25+", label: "Successful projects", note: "Web, CMS & e-commerce" },
  { value: "99%", label: "Client satisfaction", note: "Collaborative delivery" },
  { value: "100%", label: "Responsive guarantee", note: "320px to 4K verified" },
];

export const TESTIMONIAL = {
  quote:
    "Collaborating with ByMohammadTahir on our SaaS dashboard and landing platform was exceptional. He delivers pixel-perfect, lightning-fast interfaces and is incredibly proactive with responsive design nuances.",
  metric: "+230%",
  metricLabel: "Increase in user engagement & conversion",
  author: "David Gutta",
  role: "Founder & CEO",
  avatar: "/heighlights.svg",
};

export const TIMELINE = [
  {
    year: "Present",
    role: "Front-End Developer",
    company: "Vividwebsolutions",
    location: "Surat, India",
    description:
      "Build responsive websites and landing pages using WordPress, Elementor, Webflow and Shopify; translate Figma designs into reusable components and custom Liquid/JS interactions.",
    bullets: [
      "Build responsive websites and landing pages using WordPress, Elementor, Webflow and Shopify; translate Figma designs into reusable components.",
      "Develop custom JavaScript interactions, CSS animations, sliders and Shopify Liquid sections with mobile-first behavior.",
      "Troubleshoot cross-browser issues, improve site performance and maintain existing client websites.",
      "Use AI coding tools to accelerate prototyping, debugging and implementation while reviewing generated code.",
    ],
  },
  {
    year: "Jan – Jun 2022",
    role: "Front-End Developer",
    company: "Precision Metal",
    location: "Surat, India",
    description:
      "Contributed to front-end development within the IT department, using HTML, CSS and JavaScript to build and maintain web interfaces.",
    bullets: [
      "Contributed to front-end development within the IT department, using HTML, CSS and JavaScript to build and maintain web interfaces.",
    ],
  },
];

export const EDUCATION = [
  {
    period: "Jul 2020 – Oct 2023",
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Swarnim Startup & Innovation University",
  },
  {
    period: "Jul 2020 – Apr 2022",
    degree: "Master in Front-End Designer (training)",
    school: "RNW Multimedia",
  },
  {
    period: "Oct 2021",
    degree: "SSC / HSC",
    school: "Anglo Urdu High School",
  },
];

export const VALUES = [
  {
    num: "01",
    title: "Pixel-Perfect Precision",
    description: "Every pixel, spacing unit, and font weight in Figma is respected and faithfully coded with precision.",
  },
  {
    num: "02",
    title: "Mobile-First Philosophy",
    description: "Flawless performance and aesthetics on small mobile screens, mid-sized tablets, laptops, and ultra-wide desktops.",
  },
  {
    num: "03",
    title: "Performance & SEO",
    description: "Clean semantic markup, optimized asset delivery, zero bundle bloat, and strong cross-browser reliability.",
  },
  {
    num: "04",
    title: "AI-Assisted Velocity",
    description: "Using modern AI coding workflows to speed up prototyping and debugging — always paired with careful code review.",
  },
];

export const SKILL_CATEGORIES = [
  {
    category: "Frontend",
    description: "Building fast, responsive, and maintainable web interfaces using modern JavaScript and React ecosystems.",
    skills: [
      { name: "HTML5 & CSS3", level: "Expert", desc: "Semantic markup, Flexbox, CSS Grid, responsive architecture", badge: "Core" },
      { name: "JavaScript (ES6+)", level: "Advanced", desc: "Custom interactions, sliders, DOM logic, async workflows", badge: "Core" },
      { name: "React.js", level: "Advanced", desc: "Reusable components, hooks, state management, clean UI architecture", badge: "Primary" },
      { name: "Next.js", level: "Advanced", desc: "App Router, SSG/SSR, image optimization, fast production builds", badge: "Primary" },
      { name: "Tailwind CSS", level: "Expert", desc: "Utility-first styling, design tokens, light/dark themes, responsive grids", badge: "Favorite" },
      { name: "shadcn/ui", level: "Proficient", desc: "Composable, accessible UI primitives customized to brand systems", badge: "UI Kit" },
    ],
  },
  {
    category: "CMS & E-Commerce",
    description: "Shipping high-converting client websites and custom storefront sections across leading platforms.",
    skills: [
      { name: "WordPress", level: "Advanced", desc: "Custom client websites, responsive themes, ongoing maintenance", badge: "Client Work" },
      { name: "Elementor", level: "Expert", desc: "Reusable templates, pixel-perfect responsive landing pages", badge: "No-Code" },
      { name: "Webflow", level: "Proficient", desc: "Clean classes, responsive layouts, custom interactions", badge: "No-Code" },
      { name: "Shopify Liquid", level: "Proficient", desc: "Custom mobile-first storefront sections & e-commerce layouts", badge: "E-Commerce" },
      { name: "Framer", level: "Familiar", desc: "Rapid interactive marketing sites and smooth layout framing", badge: "No-Code" },
    ],
  },
  {
    category: "UI, Motion & Performance",
    description: "Translating designs into smooth, cross-browser tested experiences with tactile interactions.",
    skills: [
      { name: "Figma", level: "Expert", desc: "UI/UX layouts, responsive framing, pixel-perfect Figma-to-code handoff", badge: "Specialty" },
      { name: "Responsive Design", level: "Expert", desc: "Mobile-first layouts verified from 320px phones to wide desktops", badge: "Guarantee" },
      { name: "CSS Animations", level: "Advanced", desc: "Keyframes, micro-interactions, GPU-friendly transitions", badge: "Motion" },
      { name: "GSAP", level: "Advanced", desc: "Scroll-linked choreography, timelines, smooth interactive scenes", badge: "Creative" },
      { name: "Swiper", level: "Advanced", desc: "Touch-friendly sliders, carousels, custom navigation controls", badge: "UI" },
      { name: "Cross-Browser Debugging", level: "Advanced", desc: "Layout consistency, speed tuning, and client site troubleshooting", badge: "QA" },
    ],
  },
  {
    category: "AI-Assisted Development",
    description: "Leveraging AI tools to accelerate delivery while maintaining strict human code review quality.",
    skills: [
      { name: "ChatGPT", level: "Advanced", desc: "Rapid ideation, debugging assistance, and content structuring", badge: "AI" },
      { name: "Claude", level: "Advanced", desc: "Code prototyping, refactoring, and architectural problem-solving", badge: "AI" },
      { name: "Prompt Engineering", level: "Proficient", desc: "Clear, context-rich prompts for reliable development outputs", badge: "Workflow" },
      { name: "AI Coding Workflows", level: "Advanced", desc: "Faster scaffolding, prototyping, and iterative UI implementation", badge: "Velocity" },
      { name: "Agent Prototyping", level: "Proficient", desc: "Exploring automated workflows and interactive prototypes", badge: "Modern" },
      { name: "AI-Assisted Code Review", level: "Advanced", desc: "Always reviewing, validating, and refining generated code", badge: "Quality" },
    ],
  },
  {
    category: "Tools & Deployment",
    description: "Version control, workspace tooling, documentation, and smooth production deployments.",
    skills: [
      { name: "Git & GitHub", level: "Advanced", desc: "Branching, pull requests, backups, clean commit workflows", badge: "Workflow" },
      { name: "VS Code", level: "Expert", desc: "Daily dev environment, extensions, rapid debugging", badge: "Editor" },
      { name: "Notion", level: "Proficient", desc: "Project specs, task tracking, and documentation", badge: "Ops" },
      { name: "Vercel", level: "Advanced", desc: "Automated CI/CD deploys, preview links, custom domains", badge: "Deploy" },
    ],
  },
];

export const SKILL_HIGHLIGHTS = [
  {
    num: "01",
    title: "100% Cross-Device Verified",
    desc: "Every component is verified on Android, iOS, iPad, tablets, laptops, and large displays so nothing ever breaks.",
  },
  {
    num: "02",
    title: "Pixel-Perfect Fidelity",
    desc: "Tight alignment with Figma files. Spacing, typography, border radius, and colors match cleanly.",
  },
  {
    num: "03",
    title: "Performance & Debugging",
    desc: "Clean semantic markup, cross-browser troubleshooting, and fast load times across devices.",
  },
  {
    num: "04",
    title: "AI-Assisted Workflow",
    desc: "Faster prototyping and iteration with AI tools — paired with careful human code review.",
  },
];

export const FAQS = [
  {
    title: "What technologies does Mo. Tahir Kalaiwala specialize in?",
    answer:
      "I specialize in HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Tailwind CSS, shadcn/ui, GSAP, Swiper, WordPress, Elementor, Webflow, Shopify Liquid, and Framer — plus AI-assisted development workflows with Claude and ChatGPT.",
  },
  {
    title: "Are your websites fully responsive across mobile, tablet, and desktop?",
    answer:
      "Yes, 100%! Every interface is built with a mobile-first philosophy and tested across mobile (from 320px), tablet, laptop, and desktop viewports to prevent layout breakages.",
  },
  {
    title: "What is the typical timeline for a web project?",
    answer:
      "A standard landing page or portfolio takes 3–7 days, while full multi-page web applications, CMS sites, or e-commerce builds typically take 2–4 weeks depending on scope.",
  },
  {
    title: "Are you open to remote roles or freelance work?",
    answer:
      "Yes! I am based in Surat, Gujarat, India and open to remote roles, freelance projects, and contract work. Call or WhatsApp me at +91 6355744550 or email kalaiwalatahir@gmail.com.",
  },
];

export const TECH_TICKER = [
  { label: "HTML", icon: "/html.svg" },
  { label: "CSS", icon: "/css.svg" },
  { label: "JavaScript", icon: "/javascript.svg" },
  { label: "Bootstrap", icon: "/bootstrap-icon.svg" },
  { label: "Tailwind CSS", icon: "/tailwind-css.svg" },
];

export const SOCIAL_TICKER = [
  { label: "LinkedIn", icon: "/linkdin-icon.svg", href: "https://www.linkedin.com/in/mo-tahir-kalaiwala-0519ab1b5/" },
  { label: "Behance", icon: "/behance-icon.svg" },
  { label: "Dribbble", icon: "/dribbble-icon.svg" },
  { label: "Instagram", icon: "/instagram-icon.svg" },
  { label: "Twitter", icon: "/twitter-icon.svg" },
];
