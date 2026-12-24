// First content of the site. Facts were checked against the project repositories on 2026-12-24.
// `npm run seed` only adds what is missing: edits made in the admin are never overwritten.

// Shown on the site. Leave contactEmail out until there is a public address.
export const site: { contactEmail?: string } = {}

export const images: Record<string, { alt: string; caption?: string }> = {
  'kartela-today.png': { alt: 'Kartela dashboard with the day schedule, new leads and follow-ups', caption: 'Demo clinic, made-up data' },
  'kartela-calendar.png': { alt: 'Kartela weekly calendar with appointments of three doctors', caption: 'Demo clinic, made-up data' },
  'kartela-finances.png': { alt: 'Kartela finances: received, costs, net and money still owed', caption: 'Demo clinic, made-up data' },
  'kartela-visit.png': { alt: 'Kartela visit form with treatments, teeth and prices', caption: 'Demo clinic, made-up data' },
  'kartela-mobile.png': { alt: 'Kartela front desk screen on a phone', caption: 'Demo clinic, made-up data' },
  'powerdesk-model.png': { alt: 'Modelled output of a 15.5 MWp solar plant over a clear day in December, March and June', caption: 'Modelled clear-sky output, provisional plant parameters. Not measured generation.' },
  'fraud-engine.png': { alt: 'Fraud engine control panel with risk signals and a live risk score of 7.2', caption: 'Demo control panel with a simulated high-risk session' },
  'board-logic.png': { alt: 'Render of the analog sensor logic board', caption: 'Rendered from the KiCad production files' },
  'board-power.png': { alt: 'Render of the power supply board with two voltage regulators', caption: 'Rendered from the KiCad production files' },
  'board-logic-hologram.png': { alt: 'Red hologram of the analog sensor logic board' },
  'board-power-hologram.png': { alt: 'Red hologram of the power supply board' },
  'solar-tracker-dashboard.png': { alt: 'Web dashboard served by the solar tracker controller', caption: 'Dashboard from the firmware, shown with sample readings' },
  'classified-x01.png': { alt: 'Blurred red silhouette of an undisclosed device' },
}

export const models = [
  { file: 'pcb-logic.glb', title: 'Analog sensor logic board', poster: 'board-logic-hologram.png', scale: 1000, upAxis: 'y' as const },
  { file: 'pcb-power.glb', title: 'Power supply board', poster: 'board-power-hologram.png', scale: 1000, upAxis: 'y' as const },
]

export const divisions = [
  {
    name: 'Software', slug: 'software', code: 'ST-01', order: 1,
    tagline: 'Systems businesses run on.',
    description: 'Full products, from database to interface: multi-tenant platforms, operator panels, billing, integrations and applied machine learning.',
    capabilities: ['SaaS platforms', 'Web applications', 'Data and machine learning', 'Integrations and APIs'],
  },
  {
    name: 'Engineering', slug: 'engineering', code: 'ST-02', order: 2,
    tagline: 'From schematic to physical object.',
    description: 'Circuit design, PCB layout, mechanical design and prototyping. Designed, simulated and prepared for manufacture.',
    capabilities: ['PCB design', 'Analog electronics', 'Mechanical CAD', 'Prototyping'],
  },
  {
    name: 'Automation', slug: 'automation', code: 'ST-03', order: 3,
    tagline: 'Machines that decide and act.',
    description: 'Controllers, firmware and energy systems that sense, decide and move, with the safety logic built in.',
    capabilities: ['Embedded firmware', 'Industrial controllers', 'Solar and energy systems', 'Monitoring and control'],
  },
]

export const projects = [
  {
    title: 'Kartela', slug: 'kartela', codename: 'ST-P01', order: 1, featured: true, published: true,
    visibility: 'full' as const, status: 'live' as const, divisions: ['software'],
    client: 'Own product', year: '2026', url: 'https://getkartela.com',
    headline: 'The operating system for dental clinics.',
    summary: 'Patients, appointments, treatments, quotations, payments, stock and doctors\u2019 pay in one platform. Live in clinics in Albania, in three languages.',
    metrics: [
      { value: '2,400+', label: 'automated tests' },
      { value: '3', label: 'languages: Albanian, Italian, English' },
      { value: '1', label: 'isolated system and database per clinic' },
    ],
    sections: [
      { heading: 'The problem', body: 'Clinics run on paper cards, spreadsheets and chat messages. Treatments, money and follow-ups live in different places, and nobody sees the whole picture.' },
      { heading: 'The system', body: 'Reception registers a visit in one screen. Quotations, receipts, balances, follow-ups and each doctor\u2019s earnings follow from it. Every change is recorded, and money is stored with the exchange rate of its day.' },
      { heading: 'The architecture', body: 'Every clinic runs its own copy with its own database, files, backups and keys. An operator panel creates, updates and watches them all. A separate product, Kartela Orto, serves orthodontists and connects to the clinics they work with.' },
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'Celery', 'Redis', 'Docker'],
    cover: 'kartela-today.png', gallery: ['kartela-today.png', 'kartela-calendar.png', 'kartela-finances.png', 'kartela-visit.png', 'kartela-mobile.png'], models: [] as string[],
  },
  {
    title: 'Powerdesk', slug: 'powerdesk', codename: 'ST-P02', order: 2, featured: true, published: true,
    visibility: 'full' as const, status: 'development' as const, divisions: ['software', 'automation'],
    client: 'ONE SOLAR', year: '2026',
    headline: 'Market intelligence for a 15.5 MW solar plant.',
    summary: 'A physical model of the plant meets electricity market data, to answer one question: what is every hour of sunlight worth?',
    metrics: [
      { value: '15.5 MW', label: 'plant modelled, Divjak\u00eb, Albania' },
      { value: '51', label: 'automated tests' },
    ],
    sections: [
      { heading: 'The model', body: 'Weather becomes irradiance, panel temperature, DC power, inverter output and exported energy, hour by hour, for fixed and tracking mounts.' },
      { heading: 'The discipline', body: 'Every number is labelled actual, modelled, simulated or illustrative. Source data is never overwritten: a changed value is stored as a new revision.' },
      { heading: 'The stage', body: 'Data collection, the plant model and earnings reports are built. It runs in simulation only and places no orders on any market.' },
    ],
    stack: ['Python', 'pvlib', 'PostgreSQL'],
    disclaimer: 'Modelled output with provisional plant parameters. Not measured generation.',
    cover: 'powerdesk-model.png', gallery: ['powerdesk-model.png'], models: [],
  },
  {
    title: 'Fraud Engine', slug: 'fraud-engine', codename: 'ST-P03', order: 3, featured: true, published: true,
    visibility: 'full' as const, status: 'hackathon' as const, divisions: ['software'],
    client: 'Fibank challenge, TechTrek Hackathon 2026', year: '2026',
    headline: 'It reads behaviour, not passwords.',
    summary: 'A real-time risk engine for digital banking that scores how a session behaves and steps in before the money leaves. Built by Team ACE in 16 hours. First place in the Fibank challenge at TechTrek Hackathon 2026, held by the Canadian Institute of Technology, Tirana.',
    metrics: [
      { value: '1st place', label: 'Fibank challenge, TechTrek Hackathon 2026' },
      { value: '16 h', label: 'from zero to working demo' },
      { value: '3', label: 'levels of response: approve, step up, lock down' },
    ],
    sections: [
      { heading: 'The threat', body: 'In modern bank fraud the customer is often the one pressing the button, coached over the phone or through a shared screen. The password is right. The behaviour is not.' },
      { heading: 'The engine', body: 'Typing rhythm, mouse movement, screen sharing, device and payee signals feed a machine learning model and a set of fixed rules, which produce one risk score.' },
      { heading: 'The response', body: 'Low risk passes untouched. Medium risk asks for biometrics. High risk locks the transfer behind a hardware key.' },
    ],
    stack: ['Python', 'Flask', 'XGBoost', 'JavaScript'],
    disclaimer: 'Hackathon demonstration on simulated data. Not a Fibank product and not used by the bank.',
    cover: 'fraud-engine.png', gallery: ['fraud-engine.png'], models: [],
  },
  {
    title: 'Zero Code', slug: 'zero-code', codename: 'ST-P04', order: 4, featured: true, published: true,
    visibility: 'full' as const, status: 'prototype' as const, divisions: ['engineering', 'automation'],
    client: 'Own research', year: '2026',
    headline: 'A building that reacts without a single line of software.',
    summary: 'Fire, intrusion, climate and irrigation control made entirely from analog electronics. No microcontroller, no firmware, nothing to hack.',
    metrics: [
      { value: '0', label: 'lines of code' },
      { value: '4', label: 'sensing chains with hardware priority' },
      { value: '2', label: 'custom circuit boards' },
    ],
    sections: [
      { heading: 'The idea', body: 'Comparators, op-amps and diode logic make every decision. Fire outranks intrusion, intrusion outranks comfort, and the order is fixed in copper.' },
      { heading: 'The boards', body: 'One board makes the supply, the other holds the logic. Both were designed in KiCad through to manufacturing files.' },
    ],
    stack: ['KiCad', 'LM393', 'LM324', 'NE555', 'ULN2003'],
    cover: 'board-logic.png', gallery: ['board-logic.png', 'board-power.png', 'board-logic-hologram.png', 'board-power-hologram.png'], models: ['pcb-logic.glb', 'pcb-power.glb'],
  },
  {
    title: 'Sun Tracker', slug: 'sun-tracker', codename: 'ST-P05', order: 5, featured: false, published: true,
    visibility: 'full' as const, status: 'prototype' as const, divisions: ['automation'],
    client: 'Own research', year: '2025',
    headline: 'Two axes, four light sensors, one industrial controller.',
    summary: 'Firmware for an Arduino Opta that keeps a solar panel pointed at the sun and serves its own control dashboard over Wi-Fi.',
    metrics: [
      { value: '2', label: 'axes of movement' },
      { value: '4', label: 'light sensors steering it' },
    ],
    sections: [
      { heading: 'The control', body: 'Light from four directions is compared and the panel moves toward the brightest, with a tolerance that stops it from hunting.' },
      { heading: 'The protection', body: 'Overheating, high wind and rain each trigger a safe state, and an emergency stop is one press away on the dashboard.' },
    ],
    stack: ['Arduino Opta', 'C++', 'Wi-Fi'],
    disclaimer: 'Prototype firmware. Wind, rain and temperature inputs are simulated.',
    cover: 'solar-tracker-dashboard.png', gallery: ['solar-tracker-dashboard.png'], models: [],
  },
  {
    title: 'Project OM', slug: 'project-om', codename: 'ST-X01', order: 6, featured: true, published: true,
    visibility: 'teaser' as const, status: 'classified' as const, divisions: ['engineering', 'software'],
    headline: 'Something precise is being built.',
    summary: 'Hardware and software, designed as one instrument. Details when it is ready.',
    metrics: [], sections: [], stack: [], cover: 'classified-x01.png', gallery: [], models: [],
  },
]

export const home = {
  heroTitle: 'Engineering what\u2019s next.',
  heroText: 'Slime Tech designs and builds software, electronics and automated systems.',
  heroModel: 'pcb-logic.glb',
  ticker: ['Software', 'Engineering', 'Automation', 'Circuit design', 'Energy systems', 'Machine learning', 'Embedded control'],
  manifestoTitle: 'We build the whole machine.',
  manifesto: 'The circuit, the firmware, the server and the screen. One company answers for all of it.',
  stats: [
    { value: '3', label: 'divisions' },
    { value: '6', label: 'projects on record' },
    { value: '2,400+', label: 'automated tests behind our flagship product' },
  ],
  contactTitle: 'Start something.',
  contactText: 'Tell us what has to exist. We reply to serious projects.',
}
