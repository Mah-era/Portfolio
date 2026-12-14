export type RoomId =
  | 'hub'
  | 'education'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'contact';
export type WorldItem = {
  eyebrow: string;
  title: string;
  body: string;
  highlights?: string[];
  image?: string;
  number?: number;
  gallery?: { src: string; caption: string }[];
  live?: string;
  language?: string;
  link?: string;
  linkLabel?: string;
};
export const roomOrder: RoomId[] = [
  'hub',
  'education',
  'experience',
  'projects',
  'skills',
  'achievements',
  'contact',
];
export const roomData: Record<
  RoomId,
  {
    label: string;
    category: string;
    title: string;
    subtitle: string;
    color: string;
    accent: string;
    ink: string;
  }
> = {
  hub: {
    label: 'Profile',
    category: 'Profile',
    title: 'Supply chain\n& operations.',
    subtitle:
      'I’m a BBA graduate from North South University with 2+ years of experience in operational planning, project management and cross-functional delivery.',
    color: '#ded9cd',
    accent: '#756047',
    ink: '#282b27',
  },
  education: {
    label: 'Education',
    category: 'Education',
    title: 'Supply Chain\nManagement.',
    subtitle:
      'BBA, North South University, 2022–2026. Graduated with a CGPA of 3.21 out of 4.00.',
    color: '#c2c6ba',
    accent: '#5c6959',
    ink: '#2c332c',
  },
  experience: {
    label: 'Work Experience',
    category: 'Experience',
    title: '25+ projects\nevery month.',
    subtitle:
      'At Mindscape Communication, I coordinated projects across 7+ accounts and five internal teams. I also built a Notion workflow for tracking 70+ company projects.',
    color: '#c1cacb',
    accent: '#526568',
    ink: '#293435',
  },
  projects: {
    label: 'Projects',
    category: 'Projects',
    title: '32 project tiles.',
    subtitle:
      'Explore planning tools, dashboards, games and simulations. Each tile opens a gallery with three views.',
    color: '#ddd5c9',
    accent: '#77604e',
    ink: '#342e29',
  },
  skills: {
    label: 'Skills',
    category: 'Skills',
    title: 'Analysis, planning\n& communication.',
    subtitle:
      'I turn business requirements into operating plans and reporting tools. My work includes 31+ AI-assisted business intelligence and digital transformation prototypes.',
    color: '#c7ccbd',
    accent: '#626a53',
    ink: '#30372b',
  },
  achievements: {
    label: 'Leadership',
    category: 'Leadership',
    title: 'BDT 2.25M+\nin sponsorships.',
    subtitle:
      'In 12+ years of competitive debating, I led eight national tournaments and served as Vice President of Debate Development at NSU Debate Club.',
    color: '#d3c8b6',
    accent: '#806b4d',
    ink: '#3d362b',
  },
  contact: {
    label: 'Contact',
    category: 'Contact',
    title: 'Graduate roles\n& opportunities.',
    subtitle:
      'Based in Dhaka. Interested in graduate and management trainee roles across supply chain, operations, business analysis, and commercial planning.',
    color: '#cec9c4',
    accent: '#746660',
    ink: '#35302e',
  },
};
export const experiences: WorldItem[] = [
  {
    eyebrow: '2023–2025 · JUNIOR EXECUTIVE',
    title: 'Mindscape Communication',
    body: 'In Planning and Project Management, I coordinated 25+ digital marketing and branding projects each month across 7+ client accounts and five internal teams.',
    highlights: [
      'Kept handoffs to around three days and coordinated 10+ event proposals and 55+ branding and pitch deliverables.',
      'Built a Notion workflow for 70+ company projects to track responsibilities, billing and follow-ups.',
      'Supported budgets, audiovisual production and on-site direction for 5+ campaigns.',
    ],
  },
  {
    eyebrow: '2020–2023 · PART-TIME',
    title: 'Project Finance Solution',
    body: 'As Stakeholder Communication Coordinator in Administration, I managed communications with 250+ stakeholders.',
    highlights: [
      'Coordinated logistics and follow-ups for 20+ meetings each month.',
    ],
  },
  {
    eyebrow: '2020–2021 · PART-TIME',
    title: 'CrossRoads Initiative',
    body: 'As Administrative Coordinator, I organised 500+ records and supported 25+ meetings and activities.',
    highlights: [
      'Documented six standard operating procedures and used Trello to coordinate a seven-person team.',
    ],
  },
];

type Project = WorldItem & {
  slug: string;
  scenes: string[];
  live: string;
  link: string;
};
const catalog: Record<number, Project> = {
  21: {
    eyebrow: 'TELECOM BUSINESS INTELLIGENCE',
    title: 'Teletics',
    linkLabel: 'GitHub (private)',
    body: 'Built a telecom decision support system with 13 modules and 30+ KPIs to connect network performance, customer retention and capital investment.',
    highlights: [
      'Separates the effects of sales volume and yield on revenue.',
      'Simulates 5,000 possible investment outcomes and compares retention options within a fixed budget.',
    ],
    language: 'Python · FastAPI · React · Recharts',
    slug: 'teletics',
    scenes: [
      'Monthly executive overview',
      'Financial performance',
      'Network performance',
    ],
    link: 'https://github.com/Mah-era/teletics',
    live: 'https://mah-era.github.io/teletics-live/',
  },
  20: {
    eyebrow: 'THE PAWPAW QUARTER',
    title: 'PawPaw World 3D V2',
    body: 'Built a walkable neighbourhood where players explore rooftops, visit shops and take on local contracts.',
    highlights: [
      'Five venues offer 15 playable stages.',
      'Seven climbable shops, a neighbourhood map and a journal help players find their next objective.',
    ],
    language: 'JavaScript · Three.js · WebGL · Web Audio',
    slug: 'pawpaw-world-3d-v2',
    scenes: ['Exploring the Quarter', 'Neighbourhood map', 'Quest journal'],
    link: 'https://github.com/Mah-era/PawPaw-World-3D-v2',
    live: 'https://mah-era.github.io/PawPaw-World-3D-v2/',
  },
  19: {
    eyebrow: 'THE PDA ARCADE',
    title: 'Love Fight',
    body: 'Created a pixel art arcade game with selectable characters and local and online play.',
    highlights: [
      'Players can choose a match mode and character before entering the arena.',
      'Peer-to-peer data channels synchronise online matches, with synthesised audio for game feedback.',
    ],
    language: 'JavaScript · Canvas · PeerJS · WebRTC',
    slug: 'love-fight',
    scenes: ['Arcade match', 'Character selection', 'Game modes'],
    link: 'https://github.com/Mah-era/love-fight-zihan',
    live: 'https://mah-era.github.io/love-fight-zihan/',
  },
  18: {
    eyebrow: '20 SCENARIOS · QUALITY & RECOVERY',
    title: 'FactorySphere',
    body: 'Built an apparel quality-analysis prototype with 20 synthetic quality scenarios to trace defects, calculate Cost of Poor Quality, and compare recovery decisions against capacity, cost, and delivery constraints.',
    highlights: [
      'Connects defects with factories, production lines, operators, material lots, and shipments to support structured root-cause investigation.',
      'Calculates quality trends and Cost of Poor Quality, then compares recovery options using inspection capacity, rework feasibility, and delivery risk.',
      'Structures CAPA closure around evidence gates, effectiveness checks, and 30/60/90-day follow-up reviews using demonstration scenarios.',
    ],
    language: 'JavaScript · IndexedDB · SheetJS',
    link: 'https://github.com/Mah-era/FactorySphere',
    slug: 'factorysphere',
    scenes: ['Quality overview', 'Defect traceability', 'Recovery comparison'],
    live: 'https://mah-era.github.io/FactorySphere/',
  },
  17: {
    eyebrow: '120 DAYS · 30 ORDERS · 3 FACTORIES',
    title: 'PlantCore',
    body: 'Built a 120-day production-planning prototype for 30 garment orders across 3 factories, 8 sewing lines, and 10 styles, comparing capacity, shipment risk, and disruption-recovery decisions using demonstration data.',
    highlights: [
      'Evaluates 7 recovery alternatives and 5 dispatch rules to compare responses to capacity, material, quality, and delivery disruptions.',
      'Compares recovery options using available capacity, shipment delays, incremental costs, penalties, and margin exposure.',
      'Links corrective actions to RACI responsibilities and PDCA/Kaizen reviews; evaluates disruption scenarios using modelled delivery, cost, and margin outcomes.',
    ],
    language: 'Python · FastAPI · SQLite',
    link: 'https://github.com/Mah-era/PlantCore',
    slug: 'plantcore',
    scenes: [
      'Production control tower',
      'Factory capacity',
      'Recovery planning',
    ],
    live: 'https://mah-era.github.io/PlantCore/',
  },
  16: {
    eyebrow: 'INTERACTIVE RESIDENCE',
    title: 'Immersive 3D Portfolio',
    body: 'Designed a seven-room portfolio where visitors can explore my work, education and experience.',
    highlights: [
      'The projects room has 32 numbered exhibits with three screenshots each.',
      'Visitors can switch lighting, use the section guide or move through the rooms in 3D.',
    ],
    language: 'React · TypeScript · Three.js',
    slug: 'immersive-3d-portfolio',
    scenes: [
      'Arrival at the residence',
      '32-project exhibition',
      'Profile room',
    ],
    link: 'https://github.com/Mah-era/Portfolio',
    live: 'https://mah-era.github.io/Portfolio/',
  },
  15: {
    eyebrow: 'INTERACTION & REUSABLE LOGIC',
    title: 'Save Farzu',
    body: 'Developed a collection of 21 browser microgames using shared game states, timed challenges, and reusable interaction logic.',
    highlights: [
      'Supports keyboard, mouse, and touch controls with difficulty adjustments across challenges.',
      'Combines character animation, procedural audio, and logic checks within a shared application structure.',
    ],
    language: 'JavaScript · SVG · Web Audio',
    link: 'https://github.com/Mah-era/save-farzu',
    slug: 'save-farzu',
    scenes: ['Rush hour challenge', 'Toast challenge', 'Catch challenge'],
    live: 'https://mah-era.github.io/save-farzu/',
  },
  14: {
    eyebrow: 'FMCG BRAND & CUSTOMER EXPERIENCE',
    title: 'FruTea',
    body: 'Translated 5 instant-tea flavour concepts into an interactive brand website, combining 3D packaging demonstrations, preparation guidance, and customer-facing product information.',
    highlights: [
      'Presents five flavour concepts through interactive 3D packaging and preparation guidance.',
      'Coordinates product information and scroll-based demonstrations to explain the proposed customer experience.',
      'Includes a brand-themed arcade game. FruTea is a product and website concept, not an operating consumer-goods business.',
    ],
    language: 'JavaScript · Three.js · GSAP',
    link: 'https://github.com/Mah-era/frutea',
    slug: 'frutea',
    scenes: ['Product showcase', 'Lemon flavour', 'Fruit Rush'],
    live: 'https://mah-era.github.io/frutea/',
  },
  13: {
    eyebrow: 'LEARNING SIMULATION',
    title: 'Purrfect Supply Chain',
    body: 'Modelled 6 operational locations in a supply-chain simulation, connecting ordering decisions and lead times to stockouts, service levels, operating costs, and the bullwhip ratio.',
    highlights: [
      'Models replenishment, stochastic demand, and stockouts across six operational locations.',
      'Calculates forecast error, operating costs, service levels, and the bullwhip ratio as decisions change.',
      'Explains cause and effect through analytical feedback and report exports; results describe simulated operations.',
    ],
    language: 'JavaScript · React · SVG',
    link: 'https://github.com/Mah-era/cozy-cat-scm-bull-game',
    slug: 'purrfect-supply-chain',
    scenes: [
      'Village supply network',
      'Order decisions',
      'Supply chain performance',
    ],
    live: 'https://mah-era.github.io/cozy-cat-scm-bull-game/',
  },
  12: {
    eyebrow: '3D DEVELOPMENT · ARCHIVED VERSION',
    title: 'PawPaw World 3D V1',
    body: 'Adapted a 2D exploration game into 5 navigable 3D districts, rebuilding movement, camera behaviour, mission tracking, and persistent progress for a browser environment.',
    highlights: [
      'Generates five consistent city districts with third-person controls, vertical traversal, and obstacle-aware camera movement.',
      'Maintains mission and collectible progress across sessions. Version 1 is preserved as a separate development archive.',
    ],
    language: 'JavaScript · Three.js · WebGL',
    link: 'https://github.com/Mah-era/PawPaw-World-3D-v1',
    slug: 'pawpaw-world-3d-v1',
    scenes: ['City exploration', 'City map', 'Mission journal'],
    live: 'https://mah-era.github.io/PawPaw-World-3D-v1/',
  },
  11: {
    eyebrow: 'STATE & PROGRESSION SYSTEMS',
    title: 'PawPaw World 2D',
    body: 'Developed a 2D browser exploration game with interconnected environments, movement physics, quests, and persistent progress.',
    highlights: [
      'Organised world rendering, player movement, audio, and game progression into separate JavaScript modules.',
      'Tracks collectibles, upgrades, and quest completion through a journal and locally saved records.',
    ],
    language: 'JavaScript · Canvas · Web Audio',
    link: 'https://github.com/Mah-era/pawpaw-world',
    slug: 'pawpaw-world-2d',
    scenes: ['Street exploration', 'District map', 'Quest log'],
    live: 'https://mah-era.github.io/pawpaw-world/',
  },
  10: {
    eyebrow: 'ONBOARDING & SYSTEM VALIDATION',
    title: 'PawPaw Power',
    body: 'Built a browser platform game with 1 tutorial, 5 campaign levels, and 52 tutorial objectives, linking player actions to progression gates and reusable game systems.',
    highlights: [
      'Organised one tutorial and five campaign levels around shared scene, player, enemy, and boss systems.',
      'Mapped 52 tutorial objectives to observable actions and progression gates, with validation of task dependencies.',
    ],
    language: 'JavaScript · Phaser · Vite',
    link: 'https://github.com/Mah-era/pawpaw-power-retro-game',
    slug: 'pawpaw-power',
    scenes: ['Grassland level', 'Movement tutorial', 'Level selection'],
    live: 'https://pawpaw-power-retro-game.vercel.app/',
  },
  9: {
    eyebrow: 'LIVE MAP FRONTEND',
    title: 'Distribution Tracker',
    linkLabel: 'GitHub (private)',
    body: 'Designed a 3D distribution interface that follows a shipment from the depot through 12 checkpoints.',
    highlights: [
      'A moving vehicle connects route progress to shipment details.',
      'Each checkpoint shows three operational indicators alongside the map.',
    ],
    language: 'React · Three.js · React Three Fiber · ECharts',
    slug: 'distribution-tracker',
    scenes: ['Depot and vehicle view', 'Shipment status', 'Delivery route'],
    link: 'https://github.com/Mah-era/scm-distributor-management-frontenddesign',
    live: 'https://distributormanagement-frontendde.netlify.app/',
  },
  8: {
    eyebrow: '10 TRANSFORMATIONS · 24 VISUALS',
    title: 'InsightBI',
    body: 'Built a reporting prototype supporting 50 MB CSV/Excel uploads, 10 data transformations, and 24 visualisation types, connecting raw data to SQL aggregation, calculated measures, and interactive reports.',
    highlights: [
      'Supports CSV/Excel ingestion, 10 data transformations, SQL aggregation, and DAX-lite calculated measures.',
      'Provides 24 visualisation types with cross-filtering and drill-down for investigating trends and exceptions.',
      'Validated reporting workflows across 13 demonstration datasets, 8 reports, and 136 dashboard widgets. Implemented authentication and 3 access levels.',
    ],
    language: 'TypeScript · React · SQL',
    link: 'https://github.com/Mah-era/insightbi',
    slug: 'insightbi',
    scenes: [
      'Executive sales report',
      'Data model and relationships',
      'Sales data transformation',
    ],
    live: 'https://insightbi.vercel.app/',
  },
  7: {
    eyebrow: 'PERSONAL FINANCE TRACKER',
    title: 'Mahera’s Pocket',
    body: 'Developed a personal-finance tracker for recording income, expenses, and savings, then reviewing spending patterns through period comparisons and category summaries.',
    highlights: [
      'Calculates savings-rate alerts, spending projections, and category anomalies using defined rules.',
      'Provides searchable transaction records, calendar summaries, custom charts, and data exports with browser-local storage.',
    ],
    language: 'JavaScript · Canvas · localStorage',
    link: 'https://github.com/Mah-era/finance-tracker',
    slug: 'mahera-s-pocket',
    scenes: [
      'Monthly budget',
      'Daily transactions calendar',
      'Spending by category and week',
    ],
    live: 'https://financialtrackerrr.netlify.app/',
  },
  6: {
    eyebrow: 'TRANSCRIPT ANALYSIS',
    title: 'NSU Graduation Audit',
    linkLabel: 'GitHub (private)',
    body: 'Built a graduation audit tool that checks transcript records against degree requirements. The walkthrough uses a test transcript.',
    highlights: [
      'Three audit levels cover earned credits, CGPA and retakes, then full graduation eligibility.',
      'The report identifies unmet requirements and separates failed attempts, waivers and zero-credit courses.',
    ],
    language: 'TypeScript · Next.js · Python · OCR',
    slug: 'nsu-graduation-audit',
    scenes: [
      'Student dashboard',
      'Level 3 transcript selection',
      'Eligibility and credit report',
    ],
    link: 'https://github.com/Mah-era/cse-coursework',
    live: './audit-demo.html',
  },
  5: {
    eyebrow: '13 MODULES · 9 KPI DASHBOARDS',
    title: 'ForecastSync',
    body: 'Built 13 analysis modules, a 10-factor forecast engine, 9 KPI dashboards, and 15 visualisations to compare demand, inventory, and forecast risk in one planning prototype.',
    highlights: [
      'Validates uploaded CSV, Excel, and JSON records before analysis.',
      'Compares forecasting methods and calculates forecast error, safety stock, and reorder points to support planning decisions.',
      'Combines regional demand views with optional external market research, keeping data sources and assumptions visible.',
    ],
    language: 'TypeScript · Next.js · Recharts',
    link: 'https://github.com/Mah-era/ForecastSync',
    slug: 'forecastsync',
    scenes: [
      'Workbook validation',
      'Demand forecast summary',
      'Forecast accuracy by period',
    ],
    live: 'https://forecastsync.onrender.com/',
  },
  4: {
    eyebrow: 'DAILY MOOD JOURNAL',
    title: 'Mood Tracker',
    body: 'Converted daily records across 5 mood states, stress, energy, and habits into calendar heatmaps, monthly trends, and exploratory comparisons in an offline analytics tracker.',
    highlights: [
      'Records five mood states alongside stress, energy, and daily prayer completion.',
      'Generates calendar heatmaps, trend charts, and exploratory comparisons. Supports JSON import and export for backups.',
    ],
    language: 'JavaScript · SVG · Canvas',
    link: 'https://github.com/Mah-era/moodtracker',
    slug: 'mood-tracker',
    scenes: [
      'Daily check-in',
      'Monthly mood and energy trends',
      'Weekly insights and correlations',
    ],
    live: 'https://moodtracker-analysis.netlify.app/',
  },
  3: {
    eyebrow: '8 DOMAINS · 30+ KPIS',
    title: 'SCM Analytics Studio',
    body: 'Consolidated 8 supply-chain domains and 30+ KPIs into one offline analytics prototype, automating data preparation, performance calculations, and management-report exports.',
    highlights: [
      'Combines 40+ algorithms with ABC/XYZ inventory segmentation, dynamic safety stock and material requirements planning from a bill of materials.',
      'Supports offline analysis through a command line, an API and Model Context Protocol.',
    ],
    language: 'Python · Streamlit · Pandas',
    link: 'https://github.com/Mah-era/scm-analytics-studio',
    slug: 'scm-analytics-studio',
    scenes: [
      'Planning control tower',
      'Demand forecast by item',
      'Safety stock and reorder points',
    ],
    live: 'https://scm-analytics-studio.onrender.com/',
  },
  2: {
    eyebrow: 'TASK PLANNING & PRIORITISATION',
    title: 'FocusFlow Planner',
    body: 'Developed an offline planning tool that organises tasks, deadlines, and dependencies using a rule-based text parser, calendar views, and a Gantt timeline.',
    highlights: [
      'Stores task records locally in IndexedDB and supports offline access through service-worker caching.',
      'Combines deadline reminders and a persistent focus timer with planning views to support daily prioritisation.',
    ],
    language: 'JavaScript · IndexedDB · PWA',
    link: 'https://github.com/Mah-era/focusflow-planner',
    slug: 'focusflow-planner',
    scenes: ['Task entry', 'Monthly calendar', 'Focus timer'],
    live: 'https://focusflow-planner.netlify.app/',
  },
  1: {
    eyebrow: '15 MODULES · 21+ VISUALISATIONS',
    title: 'SCM Distributor Management Tracker',
    body: 'Centralised 15 distribution modules and 21+ performance visualisations in a browser-based prototype, connecting inventory, orders, transport, delivery, returns, and cost monitoring.',
    highlights: [
      'Connects 11 data collections to track stock, orders, transport costs and deliveries.',
      'Maps distribution routes, audits formulas and scores performance across five factors. Reports export in four formats.',
    ],
    language: 'React · Recharts · ECharts',
    link: 'https://github.com/Mah-era/scm-distributor-management',
    slug: 'scm-distributor-management-tracker',
    scenes: [
      'Distribution KPIs',
      'Supply chain flow and route map',
      'Performance scorecard',
    ],
    live: 'https://scm-distributor-management-prototype.netlify.app/',
  },
};

// The source document repeats 21–11 as 32–22. Keep the numbering while
// sharing each project's files and rotating its cover for the second exhibit.
export const projects: WorldItem[] = Array.from({ length: 32 }, (_, index) => {
  const number = 32 - index;
  const { slug, scenes, ...project } =
    catalog[number > 21 ? number - 11 : number];
  const gallery = scenes.map((caption, i) => ({
    caption,
    src: `./assets/projects/${slug}/${i + 1}.webp`,
  }));
  if (number >= 11 && number <= 21) gallery.push(...gallery.splice(0, 1));
  return {
    ...project,
    number,
    gallery,
    image: gallery[0].src,
    linkLabel: project.linkLabel ?? 'GitHub',
  };
});

export const roomItems: Record<RoomId, WorldItem[]> = {
  hub: [
    {
      eyebrow: 'BBA · NORTH SOUTH UNIVERSITY',
      title: 'Supply Chain Management',
      body: 'I’m a BBA graduate based in Dhaka. I work on operational planning, project management and process improvement.',
      highlights: [
        '2+ years of professional experience across planning and execution.',
        'Coordinated 25+ monthly projects for 7+ accounts across five internal teams.',
      ],
    },
    {
      eyebrow: 'ANALYTICS & DIGITAL TRANSFORMATION',
      title: '31+ AI-assisted prototypes',
      body: 'I build tools that connect business requirements to decisions about inventory, production, investment and delivery.',
      highlights: [
        'SCM Analytics Studio brings 30+ KPIs into one workspace.',
        'Teletics compares investment scenarios and retention budgets.',
      ],
    },
    {
      eyebrow: 'DEBATE & LEADERSHIP',
      title: 'Eight national tournaments',
      body: 'In 12+ years of competitive debate, I secured BDT 2.25M+ in sponsorships and led organising and training teams.',
      highlights: [],
    },
  ],
  education: [
    {
      eyebrow: '2022–2026 · BBA',
      title: 'North South University',
      body: 'Bachelor of Business Administration, major in Supply Chain Management. CGPA 3.21/4.00.',
      highlights: [],
    },
    {
      eyebrow: '2020 · HSC',
      title: 'Holy Cross College',
      body: 'Higher Secondary Certificate. GPA 5.00/5.00.',
      highlights: [],
    },
    {
      eyebrow: '2018 · SSC',
      title: 'YWCA Higher Secondary Girls’ School',
      body: 'Secondary School Certificate. GPA 5.00/5.00.',
      highlights: [],
    },
  ],
  experience: experiences,
  projects,
  skills: [
    {
      eyebrow: 'SUPPLY CHAIN',
      title: 'Inventory & procurement',
      body: 'I use purchase price variance, supplier lead time, on-time and in-full delivery, and fill rates to evaluate supply performance.',
      highlights: [
        'Material requirements planning, reorder points and service levels.',
      ],
    },
    {
      eyebrow: 'BUSINESS ANALYSIS',
      title: 'Planning & decisions',
      body: 'I analyse business requirements, investigate root causes and compare costs and benefits.',
      highlights: [
        'Sales and operations planning scenarios, risk assessment and sensitivity analysis.',
      ],
    },
    {
      eyebrow: 'PROJECT MANAGEMENT',
      title: 'People & processes',
      body: 'I coordinate stakeholders, document ownership and track work across teams.',
      highlights: [
        'Project schedules, process optimisation, proposals and presentations.',
      ],
    },
    {
      eyebrow: 'TOOLS',
      title: 'Analytics & prototyping',
      body: 'Advanced Microsoft 365, including Excel macros, PowerPoint, Word and Project.',
      highlights: [
        'Power BI, Notion and Python for reporting and automation.',
        'Predictive analytics, statistical modelling and AI-assisted prototyping.',
      ],
    },
  ],
  achievements: [
    {
      eyebrow: '2025–2026 · VICE PRESIDENT, DEBATE DEVELOPMENT',
      title: 'NSU Debate Club',
      body: 'Secured BDT 1.4M+ in corporate sponsorships and mentored debaters who contributed to 25+ national achievements.',
      highlights: [
        'Co-led 10 sub-executives and 60 volunteers across six teams.',
        'Ran 60+ training sessions and three recruitment initiatives for 350+ participants, with over 80% attendance and about 99% positive feedback.',
      ],
    },
    {
      eyebrow: '2023–2024 · TOURNAMENT ORGANISATION',
      title: 'NSU Dialogue, BDC ProAms & NSU IV',
      body: 'As Assistant Tournament Director in 2024, I helped run two national English debate tournaments with 300+ participants from 32 institutions and 40 organisers each.',
      highlights: [
        'In 2023 I coordinated 20 volunteers across six workstreams for the four-day NSU IV in Bangla and English.',
      ],
    },
    {
      eyebrow: '2019 & 2021 · PRESIDENT',
      title: 'HCDC Championships',
      body: 'Secured BDT 600,000+ across two tournaments, each bringing together 32 colleges.',
      highlights: [
        'Worked with 20 organisers and kept spending within 99% of budget.',
      ],
    },
    {
      eyebrow: '2017 · PRESIDENT',
      title: 'YWCA Debate Tournament',
      body: 'Raised BDT 250,000+ and led 50 team members through a four-day event for 300+ participants.',
      highlights: ['Coordinated ten sponsor placements.'],
    },
  ],
  contact: [
    {
      eyebrow: 'RECRUITMENT & PROFESSIONAL CONTACT',
      title: 'LinkedIn',
      body: 'Professional profile for graduate and management trainee opportunities in supply chain, operations, business analysis, and commercial planning.',
      link: 'https://www.linkedin.com/in/mahera-tasfee/',
      linkLabel: 'View LinkedIn profile',
    },
    {
      eyebrow: 'PROJECT CODE & DOCUMENTATION',
      title: 'GitHub',
      body: 'Repositories for analytics prototypes, operational models, personal tools, and interactive projects. Review the code and documentation for each project’s scope.',
      link: 'https://github.com/Mah-era',
      linkLabel: 'View GitHub profile',
    },
    {
      eyebrow: 'BASED IN DHAKA, BANGLADESH',
      title: 'Email',
      body: 'Contact me about roles, interviews or project collaborations in Dhaka and beyond.',
      link: 'mailto:maheratasfee@gmail.com',
      linkLabel: 'Email Mahera',
    },
    {
      eyebrow: 'CURRICULUM VITAE',
      title: 'Mahera Tasfee',
      body: 'Download my CV for my education, work experience, selected projects and debate leadership.',
      link: './Mahera-Tasfee-CV.docx',
      linkLabel: 'Download CV (Word)',
    },
  ],
};
