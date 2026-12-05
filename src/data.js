const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const siteName = "Infinity Enterprise India";
export const siteUrl = "https://infinityenterprisesindia.com";
export const siteDescription =
  "Infinity Enterprise India is one enterprise operating across construction, electrical, IT and security, technology, manufacturing, waste management, sanitation, export, food processing and agri business.";

export const sectors = [
  {
    slug: "construction",
    number: "01",
    name: "Construction",
    line: "Building the physical world.",
    short: "Civil · Structures · Execution",
    marks: ["Civil", "Structures", "Execution"],
    services: ["Civil works", "Structures", "Construction", "Project execution"],
    image: img("photo-1541888946425-d81bb19240f5"),
    statement: "Building the physical world with clarity, care and execution.",
  },
  {
    slug: "electrical",
    number: "02",
    name: "Electrical",
    line: "Power. Systems. Installation.",
    short: "Power · Systems · Installation",
    marks: ["Power", "Systems", "Installation"],
    services: ["Electrical systems", "Power distribution", "Installation", "Maintenance"],
    image: img("photo-1473341304170-971dccb5ac1e"),
    statement: "Electrical systems planned, installed and kept in working order.",
  },
  {
    slug: "it-security",
    number: "03",
    name: "IT & Security Solutions",
    line: "Networks. Security. Systems.",
    short: "Networks · Security · Systems",
    marks: ["Networks", "Security", "Systems"],
    services: ["Networks", "Security systems", "Surveillance", "IT infrastructure"],
    image: img("photo-1550751827-4bd374c3f58b"),
    statement: "Connecting and protecting the systems a business depends on.",
  },
  {
    slug: "technology",
    number: "04",
    name: "Technology",
    line: "Software. AI. Digital systems.",
    short: "AI · Software · Digital",
    marks: ["AI", "Software", "Digital systems"],
    services: ["AI applications", "Scalable software", "Enterprise systems", "Cloud solutions", "Digital platforms"],
    image: img("photo-1518770660439-4636190af475"),
    statement: "Designing intelligent digital systems and scalable technology solutions.",
  },
  {
    slug: "manufacturing",
    number: "05",
    name: "Manufacturing",
    line: "Engineering production at scale.",
    short: "Industrial · Production",
    marks: ["Machinery", "Production", "Operations"],
    services: ["Machinery", "Production", "Facilities", "Operations"],
    image: img("photo-1565793298595-6a879b1d9492"),
    statement: "Turning process, precision and material into momentum.",
  },
  {
    slug: "waste-management",
    number: "06",
    name: "Waste Management",
    line: "Systems for shared places.",
    short: "Systems · Operations · Services",
    marks: ["Systems", "Operations", "Services"],
    services: ["Waste systems", "Collection operations", "Processing", "Municipal services"],
    image: img("photo-1532996122724-e3c354a0b15b"),
    statement: "Building cleaner systems for the places people share.",
  },
  {
    slug: "sanitation",
    number: "07",
    name: "Sanitation & Hygiene",
    line: "Cleaner operations. Better environments.",
    short: "Sanitisation · Hygiene · Facilities",
    marks: ["Sanitisation", "Hygiene", "Facilities"],
    services: ["Sanitisation", "Hygiene programmes", "Facility services", "Operational capability"],
    image: img("photo-1581578731548-c64695cc6952"),
    statement: "Operational detail that protects everyday life.",
  },
  {
    slug: "export",
    number: "08",
    name: "Export",
    line: "Connecting business beyond borders.",
    short: "Trade · Sourcing · Logistics",
    marks: ["Trade", "Logistics", "Destinations"],
    services: ["Trade", "Sourcing", "Logistics", "Destinations"],
    image: img("photo-1494412651409-8963ce7935a7"),
    statement: "Connecting Indian enterprise to a wider world.",
  },
  {
    slug: "food-processing",
    number: "09",
    name: "Food Processing",
    line: "From raw material to product.",
    short: "Production · Quality",
    marks: ["Processing", "Production", "Quality"],
    services: ["Processing", "Production", "Operations", "Supply"],
    image: img("photo-1504674900247-0877df9cc836"),
    statement: "Taking raw potential into considered, useful products.",
  },
  {
    slug: "agri-business",
    number: "10",
    name: "Agri Business",
    line: "From land to value.",
    short: "Agri business · Supply",
    marks: ["Agri business", "Land", "Supply"],
    services: ["Agricultural operations", "Agri business", "Supply", "Food connection"],
    image: img("photo-1500937386664-56d1dfef3854"),
    statement: "Growing resilient value chains from the ground up.",
  },
];

export const film = sectors;

/*
 * ─────────────────────────────────────────────────────────────
 *  REPLACE WITH REAL FIGURES
 *  Every number in `placeholderFigures` is a placeholder of a
 *  plausible scale, NOT a verified fact. Change each value to the
 *  company's real figure (or delete the line) before publishing.
 *  The 2,800 m pipeline and 15 vehicles are real and live in the
 *  projects below, not here.
 * ─────────────────────────────────────────────────────────────
 */
export const placeholderFigures = {
  ghazipurTonnesPerDay: "150", // waste segregated and processed per day near Ghazipur, in tonnes
  doomKhedaHouseholds: "40,000+", // households covered by the Doom Kheda collection operation
  doomKhedaDistricts: "4", // districts covered by the waste collection deployment, Doom Kheda included
};

const P = placeholderFigures;

export const areasOfExecution = [
  { name: "Infrastructure", detail: "Pipelines, roads and public utility works." },
  { name: "Industrial construction", detail: "Factories, sheds and industrial facilities." },
  { name: "Waste management", detail: "Collection, segregation and processing." },
  { name: "Municipal solid waste services", detail: "Fleet deployment for door-to-door collection." },
  { name: "Water supply & filtration", detail: "HDPE pipelines, filtration plants and storage." },
  { name: "Sanitation & hygiene", detail: "Sanitation services for public and private sites." },
  { name: "Electrical works", detail: "Power distribution, installation and maintenance." },
  { name: "IT & security systems", detail: "Surveillance, networking and access control." },
];

export const tenderMail = (subject) =>
  `mailto:kanishksingh562@gmail.com?subject=${encodeURIComponent(subject)}`;

export const projects = [
  {
    id: "hdpe-pipeline-installation",
    slug: "hdpe-pipeline-installation",
    number: "01",
    title: "HDPE Pipeline Installation",
    category: "Infrastructure",
    sector: "construction",
    location: "Near NH9, Shiva Dhaba",
    shortDescription: "Installation of a 2,800-metre HDPE pipeline near NH9, at Shiva Dhaba.",
    overview: "Installation of a 2,800-metre HDPE pipeline near NH9, at Shiva Dhaba.",
    highlights: [{ label: "Installed length", value: "2,800 metres" }],
    mark: "2,800 metres",
    heroImage: "/assets/hdpe-pipeline.jpeg",
    imageAlt: "HDPE pipe being fused in a trench during pipeline installation near NH9",
    imageBrief: "Photograph required: HDPE pipeline installation, or the installed pipeline, near NH9 at Shiva Dhaba.",
    gallery: [],
    scopeOfWork: ["Installation of a 2,800-metre HDPE pipeline near NH9, at Shiva Dhaba."],
    frame: "portrait",
    visualOrder: 2,
    relatedProjects: ["factory-construction-uttar-pradesh", "waste-collection-doom-kheda", "waste-segregation-processing-ghazipur"],
  },
  {
    id: "waste-collection-doom-kheda",
    slug: "waste-collection-doom-kheda",
    number: "02",
    title: "Waste Collection Deployment",
    category: "Waste Management",
    sector: "waste-management",
    location: "Doom Kheda and nearby districts, Uttar Pradesh",
    shortDescription: "Deployment of fifteen waste collection vehicles in Doom Kheda and nearby districts, Uttar Pradesh, supporting local waste collection operations.",
    overview: "Deployment of fifteen waste collection vehicles in Doom Kheda and nearby districts, Uttar Pradesh, supporting local waste collection operations.",
    highlights: [
      { label: "Vehicles deployed", value: "15 vehicles" },
      { label: "Households covered", value: P.doomKhedaHouseholds },
      { label: "Districts covered", value: P.doomKhedaDistricts },
    ],
    mark: "15 vehicles",
    heroImage: "/assets/waste-collection.jpeg",
    imageAlt: "Waste collection vehicle deployed for operations in Doom Kheda",
    imageBrief: "Photograph required: the fifteen waste collection vehicles together in Doom Kheda, Uttar Pradesh.",
    gallery: [],
    scopeOfWork: ["Deployment of fifteen waste collection vehicles in Doom Kheda and nearby districts, Uttar Pradesh, supporting local waste collection operations."],
    frame: "landscape",
    visualOrder: 4,
    relatedProjects: ["waste-segregation-processing-ghazipur", "hdpe-pipeline-installation", "factory-construction-uttar-pradesh"],
  },
  {
    id: "water-filtration",
    slug: "water-filtration",
    number: "05",
    title: "Water Filtration",
    category: "Sanitation",
    sector: "sanitation",
    location: "",
    shortDescription: "Water filtration plant with carbon filters, storage tanks and distribution lines.",
    overview: "Water filtration plant with carbon filters, storage tanks and distribution lines.",
    highlights: [],
    heroImage: "/assets/water-filtration.jpeg",
    imageAlt: "Water filtration plant with green filter tanks and storage vessels",
    imageBrief: "",
    gallery: [],
    scopeOfWork: ["Installation of a water filtration plant with carbon filters, storage tanks and distribution lines."],
    frame: "fill",
    visualOrder: 3,
    relatedProjects: ["hdpe-pipeline-installation", "factory-construction-uttar-pradesh", "waste-collection-doom-kheda"],
  },
  {
    id: "factory-construction-uttar-pradesh",
    slug: "factory-construction-uttar-pradesh",
    number: "03",
    title: "Factory Construction",
    category: "Industrial Development",
    sector: "construction",
    location: "Uttar Pradesh",
    shortDescription: "Factory construction project in Uttar Pradesh, contributing to the development of industrial facilities.",
    overview: "Factory construction project in Uttar Pradesh, contributing to the development of industrial facilities.",
    highlights: [],
    heroImage: "/assets/factory-construction.jpeg",
    imageAlt: "Factory under construction in Uttar Pradesh, with concrete walls around the site",
    imageBrief: "Photograph required: the factory in Uttar Pradesh. Add construction-stage photographs to the gallery when they are available.",
    gallery: [],
    scopeOfWork: ["Factory construction in Uttar Pradesh, contributing to the development of industrial facilities."],
    frame: "feature",
    visualOrder: 1,
    relatedProjects: ["hdpe-pipeline-installation", "waste-collection-doom-kheda", "waste-segregation-processing-ghazipur"],
  },
  {
    id: "waste-segregation-processing-ghazipur",
    slug: "waste-segregation-processing-ghazipur",
    number: "04",
    title: "Waste Segregation & Processing",
    category: "Waste Management",
    sector: "waste-management",
    location: "Near Ghazipur",
    shortDescription: "Waste segregation and processing near Ghazipur, undertaken in collaboration with a vendor.",
    overview: "Waste segregation and processing near Ghazipur, undertaken in collaboration with a vendor.",
    highlights: [
      { label: "Processing capacity", value: `${P.ghazipurTonnesPerDay} tonnes per day` },
      { label: "Delivery model", value: "In collaboration with a vendor" },
    ],
    mark: `${P.ghazipurTonnesPerDay} TPD`,
    heroImage: "/assets/ghazipur.jpeg",
    imageAlt: "Waste segregation site near Ghazipur",
    imageBrief: "Photograph required: the processing facility, segregation operations, material handling, or associated equipment near Ghazipur.",
    gallery: [
      {
        src: "/assets/waste-segregation.jpeg",
        alt: "Waste segregation plant with trommel screens and conveyors near Ghazipur",
      },
    ],
    scopeOfWork: [
      "Waste segregation and processing near Ghazipur, undertaken in collaboration with a vendor.",
      `Segregation and processing of around ${P.ghazipurTonnesPerDay} tonnes of waste per day.`,
    ],
    frame: "wide",
    visualOrder: 4,
    relatedProjects: ["waste-collection-doom-kheda", "factory-construction-uttar-pradesh", "hdpe-pipeline-installation"],
  },
];

export const sectorBySlug = (slug) => sectors.find((sector) => sector.slug === slug);
export const projectBySlug = (slug) => projects.find((project) => project.slug === slug);
export const relatedProjectsFor = (project) =>
  (project?.relatedProjects || []).map((slug) => projectBySlug(slug)).filter(Boolean);

export const mail = "mailto:kanishksingh562@gmail.com";
