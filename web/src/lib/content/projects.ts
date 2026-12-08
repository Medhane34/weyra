export interface ProjectSector {
  slug: string;
  label: string;
}

export const projectSectors: ProjectSector[] = [
  { slug: "construction", label: "Construction" },
  { slug: "transport", label: "Transport" },
  { slug: "agro", label: "Agro-industry" },
  { slug: "real-estate", label: "Real estate" },
  { slug: "trading", label: "Trading & supply" },
];

export const projectCountries: ProjectSector[] = [
  { slug: "ethiopia", label: "Ethiopia" },
  { slug: "uganda", label: "Uganda" },
  { slug: "south-sudan", label: "South Sudan" },
];

export type StatusTone = "active" | "pipeline" | "confirm";

export interface ProjectFigure {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectDetail {
  /** What the engagement covered, in plain scope lines. */
  scope: string[];
  /** Who the work was for, or the programme it sat inside. */
  client: string;
  clientNote?: string;
  /** What it left behind. */
  outcome: string;
  outcomeNote?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  location: string;
  /** Display line for the record header. */
  sectorLine: string;
  sectors: string[];
  countries: string[];
  status: string;
  statusTone: StatusTone;
  summary: string;
  figures: ProjectFigure[];
  detail: ProjectDetail;
  image: string;
  imageAlt: string;
}

export const projectStats: ProjectFigure[] = [
  { label: "Countries on the record", value: "03" },
  {
    label: "Largest secured subcontract",
    value: "USD 417M",
    note:
      "Dr. John Garang Memorial University, Bor — within a USD 869M programme. The profile states a 300M figure on one page and a 417M subcontract on another.",
  },
  {
    label: "Land under agro development",
    value: "≈62,000 ha",
    note:
      "Client to confirm: 1,000 ha Mizan + 6,000 ha Gambela + 10,000 ha Somali + ~45,000 ha Somali/Afar.",
  },
  { label: "Sectors represented", value: "05" },
];

export const projects: Project[] = [
  {
    id: "jgm-university",
    number: "01",
    title: "Dr. John Garang Memorial University — Expansion",
    location: "Bor, South Sudan",
    sectorLine: "Education · Construction",
    sectors: ["construction"],
    countries: ["south-sudan"],
    status: "Under delivery",
    statusTone: "active",
    summary:
      "Subcontracted expansion of a national university campus, delivered within a multi-donor programme promoted for the Ministry of Education. The group’s largest secured mandate to date.",
    figures: [
      { label: "Subcontract", value: "USD 417M" },
      { label: "Programme", value: "USD 869M" },
      { label: "Location", value: "Bor, South Sudan" },
    ],
    detail: {
      scope: [
        "Campus expansion works on an active national university site",
        "Construction management and site organisation within a larger programme",
        "Institutional building works delivered to programme specifications",
      ],
      client:
        "Promoted by Intertorco Europe Ltd for the Ministry of Education, South Sudan.",
      outcome:
        "A national institution expanded by a Grade I contractor operating outside its home market — and the reference against which the group’s delivery capacity is judged.",
      outcomeNote:
        "Profile states a 300M figure on one page and a 417M subcontract on another; this page publishes 417M within the 869M programme.",
    },
    image: "/images/project-university.jpg",
    imageAlt:
      "Illustrative view of a multi-storey university building under construction, with scaffolding and a tower crane",
  },
  {
    id: "roads-dry-port",
    number: "02",
    title: "Road & Dry Port Construction and Rehabilitation",
    location: "South Sudan",
    sectorLine: "Transport · Infrastructure",
    sectors: ["transport"],
    countries: ["south-sudan"],
    status: "Status to confirm",
    statusTone: "confirm",
    summary:
      "Rehabilitation and new-build road corridors linked to dry port capacity — the logistics spine for landlocked trade in the region.",
    figures: [
      { label: "Contract value", value: "To be confirmed" },
      { label: "Scope", value: "Corridors + dry port" },
      { label: "Country", value: "South Sudan" },
    ],
    detail: {
      scope: [
        "Rehabilitation of existing road corridors",
        "New-build carriageway and drainage works",
        "Dry port infrastructure tied to regional trade routes",
      ],
      client: "Client and programme to be confirmed before publication.",
      clientNote:
        "Client to confirm contracting authority, contract value and completion status.",
      outcome:
        "Corridor and dry port capacity that shortens the route between a landlocked market and its ports.",
    },
    image: "/images/project-roads.jpg",
    imageAlt:
      "Illustrative view of a newly paved highway running toward a dry port container yard",
  },
  {
    id: "agro-estates",
    number: "03",
    title: "Vertically Integrated Agro-Industry — Four Estates",
    location: "Mizan, Gambela, Somali & Afar, Ethiopia",
    sectorLine: "Agro-industry",
    sectors: ["agro"],
    countries: ["ethiopia"],
    status: "In development",
    statusTone: "pipeline",
    summary:
      "Four estates spanning roughly 62,000 hectares: coffee, palm oil and spices; rice and sesame; cotton to textile; and mixed crop, dairy and fattening operations.",
    figures: [
      {
        label: "Land under development",
        value: "≈62,000 ha",
        note:
          "Client to confirm: 1,000 ha Mizan + 6,000 ha Gambela + 10,000 ha Somali + ~45,000 ha Somali/Afar.",
      },
      { label: "Estates", value: "04" },
      {
        label: "Programme value",
        value: "USD 5B",
        note:
          "Profile labels the USD 5B as programme value; client to confirm it is not presented as completed investment.",
      },
    ],
    detail: {
      scope: [
        "Land preparation, irrigation and access works",
        "Perennial and seasonal cropping at estate scale",
        "Processing and value addition on site",
        "Aggregation, grading and export offtake",
      ],
      client:
        "Group-owned development across four sites in Ethiopia, with offtake intended for regional and export markets.",
      outcome:
        "A long-duration asset base that moves the group from raw commodity to processed product, and balances the construction cycle.",
    },
    image: "/images/project-agro.jpg",
    imageAlt:
      "Aerial illustrative view of an irrigated agricultural estate in the Ethiopian highlands",
  },
  {
    id: "real-estate",
    number: "04",
    title: "Commercial & Real Estate Development",
    location: "Kampala, Uganda",
    sectorLine: "Real estate · Construction",
    sectors: ["real-estate", "construction"],
    countries: ["uganda"],
    status: "In development",
    statusTone: "pipeline",
    summary:
      "Residential, commercial and mixed-use development in the group’s Ugandan market — the capability that follows from a Grade I contractor licence and in-house construction management.",
    figures: [
      { label: "Status", value: "In development" },
      { label: "Market", value: "Kampala, Uganda" },
      { label: "Scope", value: "To be confirmed" },
    ],
    detail: {
      scope: [
        "Residential and commercial building works",
        "Mixed-use precinct planning and delivery",
        "Construction management for group-owned developments",
      ],
      client:
        "Group development. Site, scope and programme to be confirmed before publication.",
      clientNote:
        "Do not publish a named development or address until the client confirms one.",
      outcome:
        "A property pipeline that keeps the construction arm working between public programmes.",
    },
    image: "/images/project-real-estate.jpg",
    imageAlt:
      "Illustrative view of a mid-rise commercial building under construction behind scaffolding in an East African city",
  },
  {
    id: "supply-programme",
    number: "05",
    title: "Bulk Materials Supply Programme",
    location: "Ethiopia · Uganda · South Sudan",
    sectorLine: "Trading · Supply",
    sectors: ["trading"],
    countries: ["ethiopia", "uganda", "south-sudan"],
    status: "Ongoing",
    statusTone: "active",
    summary:
      "Contract supply of cement, bitumen, reinforcement bar, aluminium profiles and seed oils to construction sites, government agencies and private buyers across three markets.",
    figures: [
      { label: "Markets served", value: "03" },
      { label: "Categories", value: "Cement · bitumen · steel" },
      { label: "Supply basis", value: "Contract & on order" },
    ],
    detail: {
      scope: [
        "Bulk cement, OPC and PPC, sequenced to pouring schedules",
        "Bitumen for paving programmes, all grades",
        "Reinforcement bar and aluminium profiles to specification",
        "Seed oils and staple food commodities",
      ],
      client:
        "Contractors, government agencies and private buyers across Ethiopia, Uganda and South Sudan.",
      outcome:
        "Materials on site, on specification and on schedule — sourced regionally and internationally, cleared and delivered.",
    },
    image: "/images/service-supply.jpg",
    imageAlt:
      "Illustrative view of a bulk materials yard with stacked cement, reinforcement bar and a loading truck",
  },
];

export interface Estate {
  id: string;
  name: string;
  region: string;
  size: string;
  sizeNote?: string;
  crops: string;
}

export const estates: Estate[] = [
  {
    id: "mizan",
    name: "Mizan",
    region: "South West Ethiopia",
    size: "1,000 ha",
    crops: "Coffee · spices · palm oil",
  },
  {
    id: "gambela",
    name: "Gambela",
    region: "Gambela",
    size: "6,000 ha",
    crops: "Rice · sesame",
  },
  {
    id: "somali",
    name: "Somali",
    region: "Somali Region",
    size: "10,000 ha",
    crops: "Cotton · palm oil · rubber",
  },
  {
    id: "somali-afar",
    name: "Somali / Afar",
    region: "Somali & Afar",
    size: "≈45,000 ha",
    sizeNote:
      "Profile describes roughly 45,000 ha across Somali and Afar; the split between the two regions is to be confirmed.",
    crops: "Mixed crop · dairy · fattening",
  },
];

export interface MethodPoint {
  number: string;
  title: string;
  body: string;
  link?: { label: string; href: string };
}

export const method: MethodPoint[] = [
  {
    number: "01",
    title: "Feasibility before mobilisation",
    body: "Cost, programme and financeability are tested before the first machine arrives, so a mandate is not discovered to be unbuildable on site.",
    link: { label: "Project financing", href: "/services#financing" },
  },
  {
    number: "02",
    title: "Documented quality control",
    body: "Inspection and testing records run alongside the works, not behind them — the evidence a lender, ministry or owner’s engineer will ask for.",
  },
  {
    number: "03",
    title: "Local labour, trained on site",
    body: "Every site carries a local workforce and a training commitment, so capability stays in the region after handover.",
  },
  {
    number: "04",
    title: "Programme reporting",
    body: "Milestones, drawdowns and site progress reported on a cadence the client and their financiers can plan around.",
    link: { label: "Engineering & construction", href: "/services#engineering" },
  },
];
