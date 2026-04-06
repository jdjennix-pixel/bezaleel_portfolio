// Sanity Import Script — runs with Node.js
// Usage: node scripts/import-projects.mjs

const PROJECT_ID = '44gb2ebh';
const DATASET = 'production';
const TOKEN = process.env.SANITY_API_TOKEN; // pass via env

if (!TOKEN) {
  console.error('❌ Missing SANITY_API_TOKEN environment variable.');
  console.error('   Run: $env:SANITY_API_TOKEN="your-write-token"; node scripts/import-projects.mjs');
  process.exit(1);
}

const documents = [
  {
    _id: 'parah-global',
    _type: 'project',
    title: 'Parah Global',
    slug: { _type: 'slug', current: 'parah-global' },
    company: 'Parah Global',
    year: '2026',
    timeline: '3',
    services: ['UI Design', 'Web Development'],
    websiteUrl: 'https://parahglobal.com',
    headline: 'A precision-crafted marine services website built to win trust and convert vessels into clients.',
    overview: "Parah Global is a marine services company based in Thoothukudi, India, offering ship repair and ship chandling to vessels at Indian and international ports. The goal was to build a professional, conversion-focused website that communicates their range of services — from hull steel renewal and underwater works to electrical repairs and safety equipment inspections — with clarity and authority. The site was designed and developed from scratch with a strong maritime industrial aesthetic, structured around trust signals, service clarity, and easy enquiry. Every section was built to serve ship agents, fleet managers, and vessel operators looking for a reliable port-side partner.",
    challenges: "The core challenge was translating a technically dense marine services business into a website that feels both credible to industry professionals and approachable to new clients unfamiliar with the brand. Structuring the broad range of repair and chandling services in a way that didn't overwhelm visitors required careful information hierarchy decisions. Designing a hero enquiry form with vessel-specific fields — service type, port location, vessel name, next port — while keeping it visually clean demanded iterative balance between functionality and aesthetics. Delivering a polished, fully responsive multi-page website within a tight three-week timeline added additional pressure to every design and development decision.",
    impact: "The completed website gave Parah Global a professional digital presence that matches the quality of their on-the-ground operations, establishing immediate credibility with ship agents and operators who visit the site. The structured service pages, 24/7 availability emphasis, and integrated enquiry form reduced friction for inbound leads and gave the client a platform they are proud to share. The client launched with a site that clearly sets them apart from competitors still relying on word-of-mouth alone.",
    stage1: { hours: '10 hrs', tags: ['Competitor Analysis', 'Moodboarding', 'Stakeholder Interviews', 'Market Research'] },
    stage2: { hours: '14 hrs', tags: ['Information Architecture', 'Sitemap', 'Content Strategy', 'User Flows', 'Brand Direction'] },
    stage3: { hours: '48 hrs', tags: ['UI Design', 'Responsive Design', 'Tailwind CSS', 'Component System', 'Performance Optimization'] },
    metricsPoint1: { value: '3 Wks', label: 'Full multi-page website delivered on schedule' },
    metricsPoint2: { value: '6+', label: 'Service categories clearly structured and presented' },
    metricsPoint3: { value: '100%', label: 'Mobile-responsive across all pages and devices' },
  },
  {
    _id: 'digi-marketrix',
    _type: 'project',
    title: 'Digi Marketrix',
    slug: { _type: 'slug', current: 'digi-marketrix' },
    company: 'Digi Marketrix',
    year: '2026',
    timeline: '5',
    services: ['Web Design', 'Web Development'],
    websiteUrl: 'https://digimarketrix.com/',
    headline: 'A conversion-first digital agency website built to turn visitors into booked consultations.',
    overview: "Digi Marketrix is a new-age digital marketing agency founded by Antony Joyson — a Digital Marketing graduate from Oxford Brookes University with a sharp focus on AI-driven strategy and measurable results. The brief was to design and develop a full brand website that communicated the agency's premium positioning, diverse service offering, and performance-first philosophy. Built with Next.js, the site features dynamic lazy-loading, a custom AI-powered chat widget, smooth scroll animations, and a Keystatic CMS backend for effortless content management. Every interface decision was made to project authority and drive prospects toward booking a free consultation.",
    challenges: "The core challenge was translating a young agency's ambitious vision into a website identity that felt credible and established — without pretending to be something it wasn't. The design had to balance bold aesthetics with clear service communication across a wide range of offerings, from SEO and performance advertising to web development and video production. On the technical side, achieving fast load times with rich visual effects — full-screen video backgrounds, glassmorphism cards, and animated reveals — required careful architecture decisions, including dynamic imports and lazy-loading for every heavy section. Integrating a real-time AI chat widget alongside a CMS that a non-technical founder could use daily added another layer of complexity.",
    impact: "The final website gave Digi Marketrix a digital presence that genuinely reflects the premium, performance-driven agency it is. The founder now has a professional platform to confidently present to prospective clients, featuring a live portfolio, a blog for thought leadership, and a streamlined contact flow that converts interest into consultations. The clean Keystatic CMS integration ensures the site remains a living asset — easy to update autonomously without touching a line of code.",
    stage1: { hours: '12 hrs', tags: ['Competitor Analysis', 'Stakeholder Interviews', 'Moodboarding', 'Market Research', 'User Personas'] },
    stage2: { hours: '16 hrs', tags: ['Information Architecture', 'Sitemap', 'Content Strategy', 'Brand Direction', 'User Flows'] },
    stage3: { hours: '52 hrs', tags: ['UI Design', 'Next.js', 'Figma', 'Responsive Design', 'GSAP Animation', 'Performance Optimization', 'Component System'] },
    metricsPoint1: { value: '5 Wks', label: 'From kickoff to full live deployment' },
    metricsPoint2: { value: '6+', label: 'Core service pages designed and launched' },
    metricsPoint3: { value: '100%', label: 'CMS-editable content, no developer needed' },
  }
];

const mutations = documents.map(doc => ({
  createOrReplace: doc
}));

const url = `https://${PROJECT_ID}.api.sanity.io/v2021-06-07/data/mutate/${DATASET}`;

const response = await fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TOKEN}`,
  },
  body: JSON.stringify({ mutations }),
});

const result = await response.json();

if (!response.ok) {
  console.error('❌ Import failed:');
  console.error(JSON.stringify(result, null, 2));
  process.exit(1);
}

console.log('✅ Successfully imported 2 projects to Sanity!');
console.log('');
result.results?.forEach(r => {
  console.log(`  → ${r.id} (${r.operation})`);
});
console.log('');
console.log('🔗 View in Sanity Studio: https://www.sanity.io/manage/personal/project/44gb2ebh');
console.log('🌐 Parah Global:    /work/parah-global');
console.log('🌐 Digi Marketrix:  /work/digi-marketrix');
