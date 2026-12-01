// Content sourced from https://vikashk.netlify.app/
// NOTE: Fields marked "TO-FILL" need real details from Vikash before launch —
// stats, project links, metrics, and case-study outcomes should be real, not invented.
export const site = {
  name: 'Vikash Kumar',
  shortName: 'Vikash',
  title: 'Frontend & Mobile Engineer',
  roleLine: 'a Frontend and Mobile Engineer',
  tagline:
    'I design, build, and ship production web and mobile products — from e-commerce storefronts to React Native apps — focused on performance, clean architecture, and results that move the business.',
  headline:
    'Frontend & Mobile Engineer — I build fast, reliable web and mobile experiences used by real customers.',
  email: 'vikashwebb@gmail.com',
  phone: '+91 85870 62088',
  location: 'Noida, India',
  region: 'New Delhi NCR',
  url: 'https://vikashk.netlify.app',
  availability: 'Available for freelance & full-time',
  social: {
    github: 'https://github.com/vikashwebb',
    linkedin: 'https://www.linkedin.com/in/vikashwebb/',
    // codepen: 'https://codepen.io/coderV',
    medium: 'https://medium.com/@vikashwebb',
    npm: 'https://www.npmjs.com/~vikashwebb',
  },
  mediumFeed:
    'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@vikashwebb',
};

export const about = {
  intro: `I'm ${site.name}, ${site.roleLine}. I design, build, and ship production web and mobile products for clients and businesses — with a focus on performance, clean architecture, and measurable results.`,
  story: {
    title: 'My story',
    paragraphs: [
      'I started my career as a web designer and developer in September 2020, and over the past six years I have grown into a frontend and mobile engineer. I have shipped e-commerce websites, brand sites, and React Native apps for real clients across retail, fashion, and consumer brands.',
      'My work is rooted in engineering discipline: clean, maintainable code, performance budgets, and interfaces that are accessible and dependable. I work well as part of a team, and I take ownership of delivery — from the first mockup to the deployed product.',
      'Based in Noida, India, I am passionate about new technologies and design. I have strong creative and analytical skills, a keen eye for detail, and I genuinely enjoy turning ideas into products that make people’s lives easier.',
    ],
  },
  mobile: {
    title: 'From web to mobile — and back',
    paragraphs: [
      'My foundation is web design and development, and since 2020 I have specialized in cross-platform mobile development with React Native. That dual background means I can take a product from a web presence to a native-feeling mobile app, and keep both experiences consistent.',
      'I care about the details that matter to users: fast load times, smooth interactions, and interfaces that simply work on any device.',
    ],
  },
  portrait: '/images/about/AboutMe.jpeg',
  secondaryImage: '/images/about/about2.webp',
  stats: [
    { value: '6+', label: 'Years experience' }, // since Sep 2020
    { value: '6+', label: 'Projects shipped' }, // TO-FILL: confirm real project count
    { value: '2', label: 'Mobile apps launched' },
  ],
  highlights: [
    'Production React Native apps (iOS & Android)',
    'E-commerce and brand websites that convert',
    'Performance and accessibility as default',
    'Client communication and on-time delivery',
  ],
};

export const collaborate = {
  title: "Let's Collaborate",
  description:
    'I help businesses ship reliable web and mobile products. Tell me what you are building.',
  cta: 'Get in touch',
};

export const contactCopy = {
  title: 'Contact me',
  subtitle:
    "Tell me what you're building and I'll help you scope it — from e-commerce websites to cross-platform mobile apps.",
  footerCta:
    'Together, we will build a product that attracts customers and grows your business.',
  formIntro: 'Fill out the form below — I typically reply within 24–48 hours.',
};

export const services = [
  {
    id: 'web-design',
    title: 'Web Design',
    description: 'Responsive, conversion-focused layouts tailored to your brand.',
    longDescription:
      'From marketing sites to e-commerce storefronts — pixel-precise design that works across every device and helps your business stand out online.',
    deliverables: ['Landing pages', 'E-commerce UI', 'Responsive layouts', 'Brand-focused design'],
    icon: 'layout',
  },
  {
    id: 'ui-ux',
    title: 'UI / UX Design',
    description: 'Interfaces and flows that reduce friction and feel polished.',
    longDescription:
      'User-centered design with clear navigation, consistent components, and thoughtful interactions — so visitors enjoy using your product and stay longer.',
    deliverables: ['Wireframes', 'UI kits', 'Prototypes', 'Design systems'],
    icon: 'sparkles',
  },
  {
    id: 'app-dev',
    title: 'App Development',
    description: 'Cross-platform mobile apps built with React Native.',
    longDescription:
      'Native-feeling mobile experiences for iOS and Android — including Get Ketch and Zink London. Built to scale, with clean architecture and store-ready releases.',
    deliverables: ['React Native apps', 'API integration', 'App UI', 'Store-ready builds'],
    icon: 'smartphone',
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Fast, maintainable websites and web apps.',
    longDescription:
      'Modern frontends with React, semantic HTML, and performance budgets — from client sites to full product builds, deployed and maintained.',
    deliverables: ['React / Vite', 'HTML & CSS', 'JavaScript', 'Deployment (Netlify)'],
    icon: 'code',
  },
];

export const projects = [
  {
    slug: 'get-ketch',
    title: 'Get Ketch',
    category: 'Mobile App',
    image: '/images/projects/ketch.jpg',
    summary: 'Cross-platform React Native app for a fashion retail brand.',
    tags: ['React Native', 'iOS', 'Android'],
    link: '', // TO-FILL: real store / live link
  },
  {
    slug: 'zink-london',
    title: 'Zink London',
    category: 'Mobile App',
    image: '/images/projects/zink.jpg',
    summary: 'React Native shopping app for the Zink London label.',
    tags: ['React Native', 'E-commerce'],
    link: '', // TO-FILL: real store / live link
  },
  {
    slug: 'siyaram',
    title: 'Siyaram',
    category: 'Frontend',
    image: '/images/projects/siyaram.jpg',
    summary: 'Frontend build for the Siyaram fabric and fashion brand.',
    tags: ['React', 'HTML', 'CSS'],
    link: '', // TO-FILL: real live link
  },
  {
    slug: 'walkway',
    title: 'Walkway',
    category: 'Frontend',
    image: '/images/projects/walkway.jpg',
    summary: 'Marketing site frontend for Walkway.',
    tags: ['Frontend', 'Responsive'],
    link: '', // TO-FILL: real live link
  },
  {
    slug: 'ahujasons',
    title: 'Ahujasons',
    category: 'Frontend',
    image: '/images/projects/ahuja.jpeg',
    summary: 'E-commerce frontend for Ahujasons shawls.',
    tags: ['E-commerce', 'UI'],
    link: '', // TO-FILL: real live link
  },
  {
    slug: 'mochi',
    title: 'Mochi',
    category: 'Frontend',
    image: '/images/projects/mochi.jpg',
    summary: 'Frontend build for the Mochi footwear brand.',
    tags: ['Frontend', 'UI'],
    link: '', // TO-FILL: real live link
  },
];

export const projectsCopy = {
  label: 'Work',
  title: 'Selected projects',
  subtitle:
    'A selection of client work — React Native apps and frontend builds for retail, fashion, and consumer brands.',
};

export const npmPackages = [
  {
    name: 'react-native-rtl-ltr-swiper',
    version: '1.0.2',
    description: 'A FlatList-based RTL & LTR swiper for React Native.',
    tags: ['React Native', 'Swiper', 'RTL & LTR'],
    npm: 'https://www.npmjs.com/package/react-native-rtl-ltr-swiper',
    repo: 'https://github.com/vikashwebb/react-native-rtl-ltr-swiper',
  },
  {
    name: 'multi-nation-input',
    version: '1.1.2',
    description:
      'International phone input with country picker and validation. Works on React Native (iOS/Android) and web via react-native-web.',
    tags: ['React Native', 'Web', 'Phone input'],
    npm: 'https://www.npmjs.com/package/multi-nation-input',
    repo: 'https://github.com/vikashwebb/multi-nation-input',
  },
];

export const npmPackagesCopy = {
  label: 'Open source',
  title: 'Published npm packages',
  subtitle:
    'Libraries I have built and published — installable with npm, open source on GitHub.',
};

export const skillIcons = {
  HTML: '/images/skills/html5.png',
  CSS: '/images/skills/css3.png',
  JavaScript: '/images/skills/js.png',
  'React Native': '/images/skills/react-native.png',
  'Vue.js': '/images/skills/vue.png',
  Bootstrap: '/images/skills/bootstrap.png',
  'Tailwind CSS': '/images/skills/tailwind.png',
  Sass: '/images/skills/sass.png',
  'Material Design': '/images/skills/md.png',
  Photoshop: '/images/skills/photoshop.png',
  'VS Code': '/images/skills/vs-studio.png',
  Git: '/images/skills/git.png',
  GitHub: '/images/skills/github.png',
  Bitbucket: '/images/skills/bitbucket.png',
  Netlify: '/images/skills/netlify.png',
};

export const skillGroups = [
  {
    name: 'Languages & frameworks',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'React Native',
      'Expo',
      'Vue.js',
    ],
  },
  {
    name: 'Styling & design',
    skills: [
      'Bootstrap',
      'Tailwind CSS',
      'Sass',
      'Material Design',
      'Photoshop',
    ],
  },
  {
    name: 'Tools & workflow',
    skills: [
      'VS Code',
      'Git',
      'GitHub',
      'Bitbucket',
      'Figma',
      'Netlify',
    ],
  },
];

export const skills = skillGroups.flatMap((g) => g.skills);

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/skills', label: 'Skills' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export const chatSuggestions = [
  'What services do you offer?',
  'Tell me about your experience',
  'How can I contact you?',
];
