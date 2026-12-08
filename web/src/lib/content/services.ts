export interface Capability {
  title: string;
  body: string;
}

export interface PillarFigure {
  value: string;
  label: string;
  note?: string;
}

export interface Pillar {
  id: string;
  number: string;
  title: string;
  /** One line used in the overview index. */
  short: string;
  /** Section headline for the detail block. */
  headline: string;
  /** Opening paragraph of the detail block. */
  intro: string;
  capabilities: Capability[];
  /** Heading over the tag list, e.g. “Works delivered”. */
  listLabel: string;
  items: string[];
  image: string;
  imageAlt: string;
  figure: PillarFigure;
  surface: "chalk" | "limestone" | "dark";
  cta: { label: string; href: string };
}

export const pillars: Pillar[] = [
  {
    id: "engineering",
    number: "03",
    title: "Engineering & Construction",
    short:
      "A Grade I general contractor for transport, institutional and real estate works.",
    headline: "Infrastructure carried from mobilisation to handover.",
    intro:
      "We build the works that carry a region’s trade and a country’s institutions: highways and dry ports, bridges, universities, public buildings and real estate. As a Grade I general contractor we hold the licence and the site organisation to run a programme end to end — and the in-house construction management to keep it accountable.",
    capabilities: [
      {
        title: "Roads, highways & dry ports",
        body: "New build, rehabilitation and corridor works tied to regional trade routes and landlocked logistics.",
      },
      {
        title: "Bridges & transport structures",
        body: "Bridge construction, culverts and drainage engineered for load, flood and design life.",
      },
      {
        title: "Universities & public buildings",
        body: "Campus expansion and institutional facilities delivered around live academic and public calendars.",
      },
      {
        title: "Real estate & city development",
        body: "Residential, commercial and mixed-use development, including planned urban precincts.",
      },
      {
        title: "Construction management",
        body: "Programme control, procurement, quality assurance and reporting for owners who need one accountable party.",
      },
      {
        title: "Quality, safety & delivery",
        body: "Documented inspection and testing, trained local labour and schedule reporting on every site we run.",
      },
    ],
    listLabel: "Works delivered",
    items: [
      "Highway rehabilitation",
      "Dry port infrastructure",
      "Bridge structures",
      "University campus",
      "Institutional buildings",
      "Mixed-use real estate",
    ],
    image: "/images/hero-infrastructure.jpg",
    imageAlt:
      "Illustrative view of a highway bridge under construction across a green East African valley at sunrise",
    figure: {
      value: "Grade I",
      label: "General contractor licence, Ethiopia — roads, bridges, public buildings and real estate.",
    },
    surface: "chalk",
    cta: { label: "Inquire about a construction project", href: "#contact" },
  },
  {
    id: "financing",
    number: "04",
    title: "Project Financing & Consultancy",
    short:
      "Feasibility, financial structuring and capital mobilisation, from concept note to financial close.",
    headline: "The gap between a sound idea and a financeable one.",
    intro:
      "Projects rarely fail on engineering. They fail between a good idea and a bankable one. We work in that gap: testing feasibility, structuring the mandate, assembling the financing and then staying through construction as the delivery partner. Promoters get one counterparty for the business case and the build.",
    capabilities: [
      {
        title: "Feasibility & design studies",
        body: "Technical, financial and market analysis that tests whether the numbers hold before capital is committed.",
      },
      {
        title: "Finance mobilisation",
        body: "Structuring and sourcing debt and equity from banks, funds and development financiers.",
      },
      {
        title: "Project structuring & advisory",
        body: "Concessions, joint ventures and public–private arrangements documented and negotiated.",
      },
      {
        title: "Construction management & supervision",
        body: "Owner’s representation, programme control and quality assurance across the delivery period.",
      },
      {
        title: "Institutional engagement",
        body: "Working with ministries, agencies and development partners on programme requirements and approvals.",
      },
      {
        title: "Reporting & governance",
        body: "Drawdown schedules, milestone certification and reporting a lender or board can act on.",
      },
    ],
    listLabel: "Support areas",
    items: [
      "Concept notes",
      "Feasibility studies",
      "Financial models",
      "Capital raising",
      "PPP structuring",
      "Owner’s representation",
    ],
    image: "/images/service-financing.jpg",
    imageAlt:
      "Illustrative view of engineers and financiers reviewing site drawings and cost models around a table",
    figure: {
      value: "Finance + build",
      label: "One accountable counterparty from the business case to handover.",
    },
    surface: "dark",
    cta: { label: "Discuss project financing", href: "#contact" },
  },
  {
    id: "agro",
    number: "05",
    title: "Agro-Industry & Agriculture",
    short:
      "Integrated estates, processing and export across roughly 62,000 hectares in Ethiopia.",
    headline: "Land at estate scale, farmed as one chain.",
    intro:
      "Agriculture is the group’s long asset. We develop land at estate scale — clearing, irrigation, planting, husbandry and processing — across four sites in Ethiopia: Mizan, Gambela, Somali and Afar. The model is vertical: the same group grows, processes and trades the crop, so quality and margin are controlled rather than argued over.",
    capabilities: [
      {
        title: "Coffee, palm oil & rubber",
        body: "Perennial estates developed for export-grade produce and long-term yield.",
      },
      {
        title: "Rice, sesame & cotton",
        body: "Seasonal cropping at irrigated scale, with cotton feeding a textile chain.",
      },
      {
        title: "Spices & horticulture",
        body: "High-value crops grown for domestic markets and export.",
      },
      {
        title: "Processing & value addition",
        body: "On-site processing that moves the group from raw commodity to finished product.",
      },
      {
        title: "Estate development",
        body: "Survey, land preparation, irrigation and access works needed to bring land into production.",
      },
      {
        title: "Off-take & export",
        body: "Aggregation, grading and shipment for buyers of volume across the region and beyond.",
      },
    ],
    listLabel: "Focus crops",
    items: [
      "Coffee",
      "Cotton",
      "Palm oil",
      "Rubber",
      "Rice",
      "Sesame",
      "Spices",
    ],
    image: "/images/project-agro.jpg",
    imageAlt:
      "Aerial illustrative view of an irrigated agricultural estate in the Ethiopian highlands",
    figure: {
      value: "≈62,000 ha",
      label: "Land under agro development across four Ethiopian estates.",
      note:
        "Client to confirm: 1,000 ha Mizan + 6,000 ha Gambela + 10,000 ha Somali + ~45,000 ha Somali/Afar.",
    },
    surface: "limestone",
    cta: { label: "Explore agro opportunities", href: "#contact" },
  },
  {
    id: "trading",
    number: "06",
    title: "Bulk Trading & Supply",
    short:
      "Imported construction materials and food commodities, supplied to contract schedules.",
    headline: "Materials on site, on specification, on schedule.",
    intro:
      "The trading arm keeps the region’s sites supplied. We import and distribute cement, bitumen, reinforcement bar, aluminium profiles and seed oils — sourced from regional and international mills, held to specification and delivered against contract schedules for contractors, government agencies and private clients. Because the group also builds, we know what a site needs and when.",
    capabilities: [
      {
        title: "Cement (OPC / PPC)",
        body: "Bulk and bagged supply sequenced to pouring schedules, with grade documentation.",
      },
      {
        title: "Bitumen, all grades",
        body: "Road-grade bitumen imported and delivered for paving programmes.",
      },
      {
        title: "Reinforcement bar & aluminium",
        body: "Steel and aluminium profiles supplied cut to the specification a structure requires.",
      },
      {
        title: "Seed oils & food commodities",
        body: "Edible oils and staple commodities in bulk and retail packs.",
      },
      {
        title: "Sourcing & logistics",
        body: "Regional and international sourcing, customs clearance and delivery to site.",
      },
      {
        title: "Contract supply",
        body: "Framework and on-order supply for contractors, government and private buyers.",
      },
    ],
    listLabel: "Product categories",
    items: [
      "Cement",
      "Bitumen",
      "Reinforcement bar",
      "Aluminium profiles",
      "Seed oils",
      "Food commodities",
    ],
    image: "/images/service-supply.jpg",
    imageAlt:
      "Illustrative view of a bulk materials yard with stacked cement, reinforcement bar and a loading truck",
    figure: {
      value: "3 markets",
      label: "Sourcing and supply across Ethiopia, Uganda and South Sudan.",
    },
    surface: "chalk",
    cta: { label: "Request supply information", href: "#contact" },
  },
];

export interface Advantage {
  number: string;
  title: string;
  body: string;
}

export const advantages: Advantage[] = [
  {
    number: "01",
    title: "Four capabilities, one contract",
    body: "Construction, financing, agro-industry and supply sit in the same group. Fewer counterparties, one chain of accountability from business case to delivered works.",
  },
  {
    number: "02",
    title: "Grade I, regionally registered",
    body: "A licensed Grade I general contractor in Ethiopia, registered in Uganda and South Sudan, with COMESA membership and AGOA market access.",
  },
  {
    number: "03",
    title: "Financing that reaches the site",
    body: "The group can mobilise capital and then build. A mandate does not have to be split between a financier and a contractor who have never worked together.",
  },
  {
    number: "04",
    title: "Delivery discipline",
    body: "Documented quality control, trained local labour, safety on site and programme reporting that a client, lender or ministry can rely on.",
  },
  {
    number: "05",
    title: "Operating experience at scale",
    body: "From a university expansion in Bor to estates of tens of thousands of hectares, the group has run programmes that outlast a single season.",
  },
];
