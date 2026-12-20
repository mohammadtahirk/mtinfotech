export const SITE = {
  brand: "ByMohammadTahir",
  shortMark: "MT",
  name: "Mohammad Tahir Kalaiwala",
  role: "Frontend Developer & Web Designer",
  location: "India",
  timezoneLabel: "IST · India",
  availability: "Available for work",
  phone: "+91 6355744550",
  phoneHref: "tel:+916355744550",
  email: "kalaiwalatahir@gmail.com",
  emailHref: "mailto:kalaiwalatahir@gmail.com",
  whatsappHref:
    "https://wa.me/916355744550?text=Hi%20ByMohammadTahir,%20I%20am%20interested%20in%20your%20web%20design%20and%20development%20services.",
  linkedinHref: "https://www.linkedin.com/in/mo-tahir-kalaiwala-0519ab1b5/",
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
];

export const SERVICES = [
  {
    number: "01",
    name: "User-Centered Design",
    tag: "Research · UX · Flows",
    description:
      "Deep user research, empathy mapping, and interface architecture to eliminate client pain points.",
  },
  {
    number: "02",
    name: "Visual & UI Design",
    tag: "Figma · Systems · Identity",
    description:
      "From custom component libraries to cohesive brand systems, creating memorable visual identities.",
  },
  {
    number: "03",
    name: "Responsive Development",
    tag: "React · Next.js · Tailwind",
    description:
      "Transforming design prototypes into blazing fast React & Next.js applications that perform on every screen.",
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
  { value: "3+", label: "Years of experience", note: "Since 2020" },
  { value: "25+", label: "Successful projects", note: "Web, UI/UX & SaaS" },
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
    year: "2023 – Present",
    role: "Senior Frontend Engineer & Designer",
    company: "Freelance & Independent Contractor",
    description:
      "Architecting high-converting Next.js applications, custom component libraries, and interactive design systems for clients worldwide.",
  },
  {
    year: "2021 – 2023",
    role: "Frontend Developer",
    company: "Digital Agencies & Tech Ventures",
    description:
      "Built scalable web interfaces with React, Tailwind CSS, and headless CMS integrations. Mentored team members on responsive development.",
  },
  {
    year: "2020 – 2021",
    role: "Junior Web Designer & UI Developer",
    company: "Creative Studio",
    description:
      "Designed wireframes, converted client requirements into intuitive UI mockups, and coded cross-browser responsive layouts in HTML5/CSS3/JavaScript.",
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
    description: "Clean semantic markup, optimized asset delivery, zero bundle bloat, and top Core Web Vitals rankings.",
  },
  {
    num: "04",
    title: "Clear Communication",
    description: "Regular updates, prompt responses, and transparent collaboration from project kick-off to post-launch support.",
  },
];

export const SKILL_CATEGORIES = [
  {
    category: "Core Frontend Frameworks",
    description: "Building fast, reactive, and scalable client-side and server-rendered web applications.",
    skills: [
      { name: "React.js", level: "Advanced", desc: "Hooks, Context, State Management, Custom Component Design", badge: "Primary" },
      { name: "Next.js (App & Pages)", level: "Advanced", desc: "SSR, SSG, Server Components, API routes, Image Optimization", badge: "Primary" },
      { name: "JavaScript (ES6+)", level: "Advanced", desc: "Async/Await, DOM manipulation, Clean Modern Syntax", badge: "Core" },
      { name: "TypeScript", level: "Proficient", desc: "Type safety, Interface definitions, Scalable architectures", badge: "Growing" },
      { name: "HTML5 & Semantic Markup", level: "Expert", desc: "Accessible, SEO-friendly, W3C standards compliant", badge: "Core" },
      { name: "Vue.js", level: "Familiar", desc: "Component architecture and reactivity system", badge: "Secondary" },
    ],
  },
  {
    category: "Styling & Responsive Design Systems",
    description: "Translating wireframes and layouts into fluid, accessible, and responsive user interfaces.",
    skills: [
      { name: "Tailwind CSS", level: "Expert", desc: "Custom configuration, Utility-first architecture, Dark mode, JIT", badge: "Favorite" },
      { name: "CSS3 / Modern CSS", level: "Expert", desc: "Flexbox, CSS Grid, Custom properties, Animations, Media queries", badge: "Core" },
      { name: "Responsive Web Design", level: "Expert", desc: "Fluid layouts tested for 320px mobile to 4K desktop screens", badge: "Guarantee" },
      { name: "Bootstrap 5", level: "Advanced", desc: "Rapid grid prototyping, Utility classes, Theme customization", badge: "Solid" },
      { name: "Design Tokens & UI Kits", level: "Proficient", desc: "Consistent spacing, typography hierarchy, and color palettes", badge: "Design" },
    ],
  },
  {
    category: "Animations & Creative Engineering",
    description: "Adding delightful micro-interactions, silky smooth scrolling, and dynamic visual flair.",
    skills: [
      { name: "Framer Motion", level: "Advanced", desc: "Layout transitions, Scroll animations, Page transitions", badge: "Animation" },
      { name: "GSAP & ScrollTrigger", level: "Advanced", desc: "Complex timeline choreography, Parallax, Stagger effects", badge: "Creative" },
      { name: "Lenis Smooth Scroll", level: "Advanced", desc: "Ultra-smooth normalized scroll behaviors across all browsers", badge: "UX" },
      { name: "WebGL / Canvas (OGL)", level: "Familiar", desc: "Shader effects, Interactive light rays, Dynamic backgrounds", badge: "Creative" },
    ],
  },
  {
    category: "Design, CMS & Tooling",
    description: "Bridging the entire workflow from initial Figma concepts to version control and deployment.",
    skills: [
      { name: "Figma to Code", level: "Expert", desc: "Pixel-perfect conversion with clean semantics and responsiveness", badge: "Specialty" },
      { name: "Git & GitHub", level: "Advanced", desc: "Branching strategies, Pull requests, Merge conflict resolution", badge: "Workflow" },
      { name: "WordPress & Elementor", level: "Advanced", desc: "Fast custom builds, Theme customizations, Page builders", badge: "No-Code" },
      { name: "Webflow", level: "Proficient", desc: "Responsive layout design, CMS structure, Custom code embeds", badge: "No-Code" },
      { name: "Vercel & Netlify", level: "Advanced", desc: "CI/CD automated deployments, Custom domains, Serverless", badge: "DevOps" },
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
    desc: "Tight alignment with design files. Spacing, typography, border radius, and colors match exactly.",
  },
  {
    num: "03",
    title: "Optimal Web Vitals",
    desc: "Fast First Contentful Paint (FCP), minimal layout shifts (CLS), and high Google PageSpeed scores.",
  },
  {
    num: "04",
    title: "Clean, Maintainable Code",
    desc: "Modular components, consistent naming conventions, and well-structured project architecture.",
  },
];

export const FAQS = [
  {
    title: "What technologies does ByMohammadTahir specialize in?",
    answer:
      "I specialize in frontend technologies including React.js, Next.js (App & Pages Router), JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Framer Motion, and GSAP. I also have deep experience converting Figma & Adobe XD designs into responsive, clean code.",
  },
  {
    title: "Are your websites fully responsive across mobile, tablet, and desktop?",
    answer:
      "Yes, 100%! Every interface is built with a mobile-first philosophy, meticulously tested across all viewports (from small 320px mobile screens to large 4K monitors) to guarantee seamless layout, readability, and interaction.",
  },
  {
    title: "What is the typical timeline for a web project?",
    answer:
      "A standard landing page or portfolio takes 3-7 days, while full multi-page web applications and SaaS platforms typically take 2-4 weeks depending on requirements and custom features.",
  },
  {
    title: "How can I reach out or book a consultation?",
    answer:
      "You can directly call or message me at +91 6355744550, send an email to kalaiwalatahir@gmail.com, or use the Contact form on this site. I respond within 24 hours.",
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
