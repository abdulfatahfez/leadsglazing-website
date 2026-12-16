// All the business details in one place. Edit here and every page updates.
// Anything marked CHECK still needs the owner to confirm before going live.

export const company = {
  name: "Leads Glazing",
  legalName: "Leads Glazing Ltd",
  rcNumber: "7286171", // CAC registration, confirmed by owner 5 Dec 2026
  tagline: "Elevating Nigerian architecture with premium glass and aluminium.",
  phone: "07031051140",
  phoneIntl: "2347031051140",
  email: "info@leadsglazing.com", // Zoho alias on the Mail Free plan; previously leadsglazing@gmail.com
  instagram: "https://www.instagram.com/leadsglazing/",
  instagramHandle: "@leadsglazing",
  ceo: "Elihu Abdulwahab",
  ceoTitle: "Managing Director / CEO",
  offices: [
    { city: "Abuja", address: "Uoo Complex, Jabi, Abuja" },
    { city: "Bida", address: "Opposite Fed Poly Big Gate, Bida, Niger State" },
  ],
  // Search engine verification codes (Google Search Console, Bing Webmaster Tools).
  verification: { google: "", bing: "398E9FEB70D9F4E9849478E171C328B4" },
  experienceYears: 9, // owner, 18 Nov 2026: "9 years+ experience"
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Projects", href: "/projects/" },
  { label: "Guides", href: "/guides/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const services = [
  {
    slug: "windows-doors",
    title: "Aluminium Windows & Doors",
    short: "Casement, sliding and pivot systems built for smooth operation and a clean finish.",
    body: "We supply, fabricate and install high-performance aluminium window and door systems for homes, offices and institutions. Every opening is measured on site, fabricated to size and fitted with quality hardware and seals.",
    points: ["Casement, sliding and pivot windows", "Hinged and sliding doors", "Fanlights and fixed glazing", "Burglary-proof options"],
    image: "/images/ministers-sunroom.jpg",
  },
  {
    slug: "curtain-wall",
    title: "Curtain Walling & Facades",
    short: "Weather-tight glass facades and ACP cladding for commercial and high-end buildings.",
    body: "From multi-storey curtain walls to spider-fitted glass and ACP cladding, we build facades that look sharp and keep the weather out.",
    points: ["Stick curtain wall systems", "Spider (point-fixed) glazing", "ACP cladding and signage frames", "Facade repairs and re-glazing"],
    image: "/images/oau-curtain-wall.jpg",
  },
  {
    slug: "glass-partitions",
    title: "Frameless Glass & Office Partitions",
    short: "Light-filled offices with frameless glass, aluminium partitions and glass doors.",
    body: "We turn open floors into working offices with frameless glass, aluminium-framed partitions and frosted or branded glass doors, usually finished in one to two days on site.",
    points: ["Frameless glass partitions and doors", "Aluminium (K-2000) mini partitions", "Frosted and branded glass film", "Reuse of existing materials where possible"],
    image: "/images/eefp-office.jpg",
  },
  {
    slug: "showers-railings",
    title: "Shower Cubicles, Railings & Balustrades",
    short: "Fixed, hinged and sliding shower glass, plus glass railings for stairs and balconies.",
    body: "Bespoke glass for bathrooms and balconies: fixed panels, hinged or sliding shower doors, stair railings and balcony balustrades.",
    points: ["Fixed-panel shower screens", "Hinged and sliding shower doors", "Stair and balcony glass railings", "Decorative laser-cut privacy screens"],
    image: "/images/shower-cubicle.jpg",
  },
  {
    slug: "plasterboard-ceilings",
    title: "Plasterboard Partitions & POP Ceilings",
    short: "Fast, clean dry-wall partitions and gypsum ceilings with a smooth finish.",
    body: "Plasterboard walls go up quickly, finish smoothly and can include doors, windows and glass vision panels. We also install gypsum-board POP ceilings with skilled crews.",
    points: ["Plasterboard walls, both faces boarded", "Doors and windows framed in", "Screeding, taping and finishing", "Gypsum-board POP ceilings"],
    image: "/images/office-partition.jpg",
  },
  {
    slug: "maintenance",
    title: "Repairs & Maintenance",
    short: "Broken glass, worn hinges, stoppers and seals replaced quickly.",
    body: "We keep existing glazing working: glass replacement, hinges, angles, stoppers and rubber seals, usually done in a single visit.",
    points: ["Glass replacement", "Hinges, stoppers and handles", "Rubber seals and weatherproofing", "Site visit and quote before work"],
    image: "/images/office-glass-door.jpg",
  },
];

// Project captions: clients kept private (owner, 18 Nov 2026); locations and years from the owner's Drive folders.
// The first six appear as "Featured works" on the home page.
export const projects = [
  { title: "Glass balustrades & windows", location: "Aiben Home", year: "", image: "/images/aiben-home.jpg", tag: "Windows & Doors" },
  { title: "Curtain wall & windows", location: "OAU, Ile-Ife", year: "2025", image: "/images/oau-curtain-wall.jpg", tag: "Curtain Wall" },
  { title: "Sunroom glazing", location: "Ministers Quarters, FCT", year: "2025", image: "/images/ministers-sunroom.jpg", tag: "Windows & Doors" },
  { title: "Frameless glass partitions", location: "NEPC, Abuja", year: "2021", image: "/images/nepc-partition.jpg", tag: "Glass Partitions" },
  { title: "Curtain wall facade", location: "Opposite American Embassy, Abuja", year: "2022", image: "/images/curtain-wall-abuja.jpg", tag: "Curtain Wall" },
  { title: "Auditorium curtain wall", location: "Kabusa, FCT", year: "2017–2019", image: "/images/kabusa-auditorium.jpg", tag: "Curtain Wall" },
  { title: "Residence glazing", location: "Katampe Extension, Abuja", year: "2019", image: "/images/katampe-residence.jpg", tag: "Windows & Doors" },
  { title: "Rooftop sunroom", location: "Gwarinpa, Abuja", year: "", image: "/images/gwarinpa-rooftop-sunroom.jpg", tag: "Windows & Doors" },
  { title: "Balcony sunroom & glass balustrade", location: "Gwarinpa, Abuja", year: "", image: "/images/gwarinpa-balcony-sunroom.jpg", tag: "Windows & Doors" },
  { title: "School windows & balconies", location: "Gwarinpa, Abuja", year: "2025", image: "/images/folton-school.jpg", tag: "Windows & Doors" },
  { title: "Corner shower cubicle", location: "Private residence", year: "2024", image: "/images/shower-corner.jpg", tag: "Shower & Interior Glass" },
  { title: "Entrance swing doors", location: "Export House (EEFP), Abuja", year: "2021", image: "/images/eefp-entrance-doors.jpg", tag: "Doors" },
  { title: "Aluminium swing doors", location: "Private residence", year: "2024", image: "/images/residence-swing-doors.jpg", tag: "Doors" },
  { title: "Sliding shower enclosure", location: "Private residence", year: "2024", image: "/images/shower-sliding.jpg", tag: "Shower & Interior Glass" },
  { title: "Window blocks", location: "OAU, Ile-Ife", year: "2025", image: "/images/oau-block-front.jpg", tag: "Windows & Doors" },
  { title: "Office fit-out", location: "Export House (EEFP), Abuja", year: "", image: "/images/eefp-office.jpg", tag: "Glass Partitions" },
  { title: "Sunroom installation", location: "Ministers Quarters, FCT", year: "2025", image: "/images/ministers-sunroom-install.jpg", tag: "Windows & Doors" },
  { title: "Glass partitions & doors", location: "NEPC, Abuja", year: "2021", image: "/images/nepc-office.jpg", tag: "Glass Partitions" },
  { title: "Curtain wall installation", location: "Kabusa, FCT", year: "2017–2019", image: "/images/kabusa-install.jpg", tag: "Curtain Wall" },
  { title: "Facade installation", location: "Multi-storey building", year: "", image: "/images/facade-in-progress.jpg", tag: "Curtain Wall" },
  { title: "Balcony glass & screens", location: "Katampe Extension, Abuja", year: "2019", image: "/images/katampe-balconies.jpg", tag: "Windows & Doors" },
  { title: "Office partitions", location: "Office interior", year: "", image: "/images/office-partition.jpg", tag: "Glass Partitions" },
  { title: "Shower cubicle", location: "Private residence", year: "", image: "/images/shower-cubicle.jpg", tag: "Shower & Interior Glass" },
  { title: "Privacy screen", location: "Interior", year: "", image: "/images/privacy-screen.jpg", tag: "Shower & Interior Glass" },
  { title: "Branded glass door", location: "Office", year: "", image: "/images/office-glass-door.jpg", tag: "Doors" },
];

// Team shown on the About page. Add a person here with a photo in public/images/ (4:5 portrait).
export const team = [
  { name: "Elihu Abdulwahab", role: "Managing Director / CEO", image: "/images/team-elihu.jpg" },
  { name: "Arc. Ayomide Zainab Makinde", role: "Project Architect", image: "/images/team-ayomide.jpg", email: "ayomide@leadsglazing.com" },
];

// FAQ on the home page (also published as FAQPage structured data for Google and AI answers).
// Only facts the owner has confirmed. Add timelines, materials and warranty once the owner answers.
export const faqs = [
  { q: "What does Leads Glazing do?", a: "We supply, fabricate and install glass and aluminium systems: aluminium windows and doors, curtain walls and facades, frameless glass and office partitions, shower cubicles, railings and balustrades, plasterboard partitions and POP ceilings, plus repairs and maintenance." },
  { q: "Where are you located?", a: "We have two offices: Uoo Complex, Jabi, Abuja, and Opposite Fed Poly Big Gate, Bida, Niger State." },
  { q: "Do you work outside Abuja and Niger State?", a: "Yes. Most of our work is in Abuja and the FCT, and we have also delivered projects further afield, such as curtain walls and windows at Obafemi Awolowo University (OAU), Ile-Ife." },
  { q: "How do I get a quote?", a: "Call or WhatsApp 07031051140, email info@leadsglazing.com, or use the contact form on this site. We visit the site, take exact measurements and then send an itemised quote covering materials, labour, transport and timeline." },
  { q: "Do you visit the site before quoting?", a: "Yes. Every quote starts with a site visit and measurement, so the price is based on your real openings, not estimates." },
  { q: "Do you give a warranty on your work?", a: "Yes. On projects completed within about six months, we cover our workmanship until the site is commissioned. The terms for each job are set out in the quote." },
  { q: "Do you supply double glazing and uPVC windows?", a: "Yes. We supply single and double glazing, and install uPVC windows on request as well as aluminium. For frameless partitions, showers and balustrades we use 10 mm to 12 mm toughened safety glass, or laminated glass in special cases." },
  { q: "How long has Leads Glazing been in business?", a: "We bring more than 9 years of hands-on glazing experience across homes, offices and institutions." },
];

export const process = [
  { step: "01", title: "Site visit & measurement", text: "We visit, take exact measurements and agree what you need, so the quote is based on your real site." },
  { step: "02", title: "Clear quotation", text: "You get an itemised, branded quote with materials, labour, transport and timeline spelled out." },
  { step: "03", title: "Fabrication & installation", text: "Our team fabricates to size and installs with quality materials, keeping you updated as we go." },
  { step: "04", title: "Inspection & handover", text: "We inspect every panel and fitting with you before handover, then stay available for maintenance." },
];

export const values = [
  { title: "Uncompromising quality", text: "From sourcing materials to the last seal, care shows in every detail." },
  { title: "Innovation", text: "Modern glazing systems and techniques that solve hard openings and lift a building." },
  { title: "Sustainability", text: "Energy-conscious choices that keep spaces bright and cooler." },
  { title: "Customer first", text: "Clear communication and a professional experience from first visit to handover." },
];

// Opening hours (owner, 30 Nov 2026) and map points (owner's Google Maps links, 30 Nov 2026).
export const hours = { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "18:00", text: "Monday to Saturday, 8am to 6pm. Closed on Sunday." };
export const foundingDate = "2017-08-01"; // owner, 30 Nov 2026
export const geo = { abuja: { lat: 9.060916, lng: 7.418625 }, bida: { lat: 9.046709, lng: 5.999851 } };
// Public profiles that belong to this business (linked as sameAs in structured data).
export const profiles = [
  "https://www.instagram.com/leadsglazing/",
  "https://www.google.com/maps?cid=3606994961033689799",
];

// One page per service at /services/<page>/. Tags pull matching photos from `projects`.
// FAQs use only facts the owner has confirmed: no prices, timelines or warranties unless stated.
export const servicePages = {
  "windows-doors": {
    page: "aluminium-windows-doors-abuja",
    h1: "Aluminium windows and doors in Abuja",
    seoTitle: "Aluminium Windows & Doors in Abuja",
    intro: "Leads Glazing supplies, fabricates and installs aluminium windows and doors for homes, offices, schools and institutions across Abuja, the FCT and Niger State. Every opening is measured on site, fabricated to size and fitted with quality hardware and seals.",
    tags: ["Windows & Doors", "Doors"],
    faqs: [
      { q: "What types of aluminium windows do you install?", a: "Casement, sliding and pivot windows, fanlights and fixed glazing, with burglary-proof options. We also build sunrooms for homes in Abuja." },
      { q: "Do you make aluminium doors as well?", a: "Yes. We fabricate and install hinged and sliding aluminium doors, swing doors for entrances and glass doors for offices." },
    ],
  },
  "curtain-wall": {
    page: "curtain-wall-glass-facade-abuja",
    h1: "Curtain walls and glass facades in Abuja",
    seoTitle: "Curtain Wall & Glass Facade Installation in Abuja",
    intro: "We install weather-tight curtain walls, spider (point-fixed) glazing and ACP cladding for commercial buildings, auditoriums and institutions. Our curtain wall work runs from Abuja and the FCT to Obafemi Awolowo University in Ile-Ife.",
    tags: ["Curtain Wall"],
    faqs: [
      { q: "Do you install curtain walls on multi-storey buildings?", a: "Yes. We install stick curtain wall systems on multi-storey buildings, including a facade opposite the American Embassy in Abuja (2022) and blocks at Obafemi Awolowo University (2025)." },
      { q: "Can you repair or re-glaze an existing facade?", a: "Yes. We carry out facade repairs and re-glazing as well as new installations." },
    ],
  },
  "glass-partitions": {
    page: "frameless-glass-partitions-abuja",
    h1: "Frameless glass and office partitions in Abuja",
    seoTitle: "Frameless Glass & Office Partitions in Abuja",
    intro: "We turn open floors into working offices with frameless glass partitions, aluminium (K-2000) mini partitions and frosted or branded glass doors. Clients include the Nigerian Export Promotion Council (NEPC) and Export House in Abuja.",
    tags: ["Glass Partitions"],
    faqs: [
      { q: "How long does an office partition job take?", a: "Most partition jobs are finished in one to two days on site, after measurement and fabrication." },
      { q: "Can you reuse our existing partition materials?", a: "Often, yes. Where profiles, doors and glass are in good condition we reuse them, which lowers the cost." },
    ],
  },
  "showers-railings": {
    page: "shower-cubicles-glass-railings-abuja",
    h1: "Shower cubicles, glass railings and balustrades in Abuja",
    seoTitle: "Glass Shower Cubicles & Railings in Abuja",
    intro: "Bespoke glass for bathrooms, stairs and balconies: fixed-panel shower screens, hinged and sliding shower doors, glass stair railings, balcony balustrades and decorative privacy screens.",
    tags: ["Shower & Interior Glass"],
    faqs: [
      { q: "Which shower cubicle styles do you offer?", a: "Fixed-panel screens, hinged doors and sliding enclosures, including corner cubicles. We measure the bathroom first so the glass fits exactly." },
      { q: "Do you install glass balustrades for balconies and stairs?", a: "Yes. We install glass railings for stairs and balconies, and decorative laser-cut privacy screens." },
    ],
  },
  "plasterboard-ceilings": {
    page: "plasterboard-partitions-pop-ceilings-abuja",
    h1: "Plasterboard partitions and POP ceilings in Abuja",
    seoTitle: "Plasterboard Partitions & POP Ceilings in Abuja",
    intro: "Plasterboard walls go up quickly, finish smoothly and can include doors, windows and glass vision panels. We also install gypsum-board POP ceilings for offices, warehouses and homes.",
    tags: [],
    faqs: [
      { q: "Can a plasterboard wall include doors and windows?", a: "Yes. We frame in doors, windows and glass vision panels, board both faces and finish with screeding and taping." },
      { q: "Do you install POP ceilings?", a: "Yes. Our crews install gypsum-board POP ceilings with a smooth finish." },
    ],
  },
  maintenance: {
    page: "glazing-repairs-maintenance-abuja",
    h1: "Glazing repairs and maintenance in Abuja",
    seoTitle: "Glass & Aluminium Repairs and Maintenance in Abuja",
    intro: "We keep existing glazing working: broken glass replaced, worn hinges, angles, stoppers and handles changed, and rubber seals renewed, usually in a single visit.",
    tags: [],
    faqs: [
      { q: "Do you repair glazing you did not install?", a: "Yes. We visit, assess the existing windows, doors or partitions, and quote before any work starts." },
      { q: "What repairs do you handle?", a: "Glass replacement, hinges, stoppers and handles, rubber seals and weatherproofing for aluminium windows, doors and partitions." },
    ],
  },
};

// Case studies at /projects/<slug>/. Client names allowed in public material (owner, 1 Dec 2026).
// Only facts already recorded for each job: what we did, where, when. No invented scope or figures.
export const caseStudies = [
  { slug: "oau-ile-ife-curtain-wall", title: "Curtain wall and windows, Obafemi Awolowo University", client: "Obafemi Awolowo University (OAU)", location: "Ile-Ife, Osun State", year: "2025", service: "curtain-wall", images: ["/images/oau-curtain-wall.jpg", "/images/oau-block-front.jpg", "/images/oau-block-side.jpg"], summary: "Curtain wall glazing and aluminium window blocks for university buildings at OAU, Ile-Ife, delivered outside our home base in Abuja, working with main contractor Polays Construction Ltd." },
  { slug: "nepc-abuja-glass-partitions", title: "Frameless glass partitions, NEPC Abuja", client: "Nigerian Export Promotion Council (NEPC)", location: "Abuja", year: "2021", service: "glass-partitions", images: ["/images/nepc-partition.jpg", "/images/nepc-office.jpg"], summary: "Frameless glass partitions and glass doors that turned open floor space into bright, separate offices." },
  { slug: "export-house-abuja-doors-office", title: "Entrance doors and office fit-out, Export House", client: "Export House (EEFP)", location: "Abuja", year: "2021", service: "glass-partitions", images: ["/images/eefp-entrance-doors.jpg", "/images/eefp-office.jpg"], summary: "Branded glass entrance swing doors and an office glass fit-out." },
  { slug: "ministers-quarters-sunroom", title: "Sunroom glazing, Ministers Quarters", client: "Private residence, Ministers Quarters", location: "FCT", year: "2025", service: "windows-doors", images: ["/images/ministers-sunroom.jpg", "/images/ministers-sunroom-install.jpg"], summary: "An aluminium-and-glass sunroom, from installation to the finished room." },
  { slug: "curtain-wall-american-embassy-area", title: "Curtain wall facade, opposite the American Embassy", client: "Multi-storey office building", location: "Abuja", year: "2022", service: "curtain-wall", images: ["/images/curtain-wall-abuja.jpg"], summary: "A full curtain wall facade on a multi-storey building opposite the American Embassy in Abuja." },
  { slug: "kabusa-auditorium-curtain-wall", title: "Auditorium curtain wall, Kabusa", client: "Auditorium", location: "FCT", year: "2017–2019", service: "curtain-wall", images: ["/images/kabusa-auditorium.jpg", "/images/kabusa-install.jpg"], summary: "A large auditorium curtain wall, from installation to completion." },
  { slug: "katampe-residence-glazing", title: "Residence glazing, Katampe Extension", client: "Private residence", location: "Katampe Extension, Abuja", year: "2019", service: "windows-doors", images: ["/images/katampe-residence.jpg", "/images/katampe-balconies.jpg"], summary: "Windows, glass balconies and decorative screens for a family home." },
  { slug: "gwarinpa-school-windows", title: "School windows and balconies, Gwarinpa", client: "School", location: "Gwarinpa, Abuja", year: "2025", service: "windows-doors", images: ["/images/folton-school.jpg", "/images/folton-school-balcony.jpg"], summary: "Aluminium windows and balcony glazing for a school building." },
];

// Client testimonials (owner sent them in chat, 16 Dec 2026). Real quotes only; light punctuation fixes.
export const testimonials = [
  { quote: "It's not even about the cost of the project first of all, but about the availability. You guys are always available and on time. That's what I love about your work.", name: "Engr. Tosin", role: "Polays Construction Ltd", project: "oau-ile-ife-curtain-wall" },
  { quote: "I love how you infuse technology into your workflow, and that's why I love working with you guys.", name: "Arc. Paul", role: "CEO, Polays Construction Ltd", project: "oau-ile-ife-curtain-wall" },
];
