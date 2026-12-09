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
  /** Three horizons of one capability, e.g. financing terms. */
  terms?: { label: string; title: string; body: string }[];
  termsHeading?: string;
  surface: "chalk" | "limestone" | "dark";
  cta: { label: string; href: string };
}

export const pillars: Pillar[] = [
  {
    id: "research",
    number: "03",
    title: "Project Study & Research",
    short:
      "Feasibility, market and technical studies for large projects — the work that decides whether a project should be built at all.",
    headline: "The study that decides whether a project is worth building.",
    intro:
      "Large works are rarely lost on site. They are lost earlier, in an assumption nobody tested: demand that was never measured, ground that was never surveyed, a route that costs more to service than it returns. We treat the study stage as the work it is — demand, site, engineering, cost and delivery tested as one case, then written down in a form a board, a ministry or a lender can interrogate before capital is committed.",
    capabilities: [
      {
        title: "Market & demand studies",
        body: "Who buys, at what price and in what volume — tested against comparable projects rather than optimism.",
      },
      {
        title: "Technical feasibility",
        body: "Site conditions, engineering options and constructability compared on cost, programme and design life.",
      },
      {
        title: "Site, environmental & social assessment",
        body: "Ground investigation, land status, access, and the environmental and social requirements a financier will screen.",
      },
      {
        title: "Cost estimating & financial modelling",
        body: "Quantities, unit rates, contingency and the operating case, so the return is visible under stated assumptions.",
      },
      {
        title: "Procurement & delivery strategy",
        body: "Contract form, packaging, tender strategy and the mobilisation sequence that fits the funding in view.",
      },
      {
        title: "Study reports & lender packs",
        body: "Findings written to be read by decision-makers — assumptions, risks and the conditions the project depends on.",
      },
    ],
    listLabel: "Study outputs",
    items: [
      "Demand study",
      "Feasibility report",
      "Cost estimate",
      "Financial model",
      "Risk register",
      "Procurement plan",
    ],
    image: "/images/service-research.jpg",
    imageAlt:
      "Survey equipment, site drawings and a topographic model laid out for a feasibility study",
    figure: {
      value: "Studies first",
      label:
        "Every large works mandate begins with a study a board, a ministry or a lender can hold us to.",
    },
    surface: "limestone",
    cta: { label: "Commission a project study", href: "#contact" },
  },
  {
    id: "import-export",
    number: "04",
    title: "Import & Export",
    short:
      "Imported materials and commodities, and graded Ethiopian produce shipped out — one desk for both directions.",
    headline: "Materials in. Produce out. One desk accountable for both.",
    intro:
      "The import and export desk keeps the region’s sites supplied and its produce moving. In: cement, bitumen, reinforcement bar, aluminium, sugar and seed oils — sourced from regional and international mills, held to specification and delivered against contract schedules. Out: Ethiopian and East African coffee, oilseeds and spices, aggregated, graded, documented and shipped to buyers. Because the group also builds, we know what a site needs and when — and customs, certificates and inland freight are handled as one chain rather than four handovers.",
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
        title: "Sugar & seed oils",
        body: "Refined sugar and edible oils imported in bulk and retail packs for wholesalers, processors and institutions.",
      },
      {
        title: "Export commodities",
        body: "Coffee, oilseeds and spices aggregated, graded and prepared for export markets.",
      },
      {
        title: "Documentation & clearance",
        body: "Contracts, certificates of origin, quality certificates, customs clearance and inland freight.",
      },
    ],
    listLabel: "Products traded",
    items: [
      "Cement",
      "Bitumen",
      "Reinforcement bar",
      "Aluminium profiles",
      "Sugar",
      "Seed oils",
      "Coffee",
      "Oilseeds",
      "Spices",
    ],
    image: "/images/service-import-export.jpg",
    imageAlt:
      "An inland goods yard with containers, bagged cement, sugar sacks and bundles of steel",
    figure: {
      value: "Import + export",
      label:
        "Cement, sugar, seed oils and metals in; graded regional produce out — one chain, one accountable desk.",
    },
    surface: "chalk",
    cta: { label: "Discuss an import or export line", href: "#contact" },
  },
  {
    id: "engineering",
    number: "05",
    title: "Engineering & Construction",
    short:
      "A Grade I general contractor for transport, institutional and real estate works.",
    headline: "Infrastructure carried from mobilisation to handover.",
    intro:
      "We build the works that carry a region’s trade and a country’s institutions: roads and highways, dams and water infrastructure, bridges, universities, public buildings and real estate. As a Grade I general contractor we hold the licence and the site organisation to run a programme end to end — and the in-house construction management to keep it accountable.",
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
        title: "Dams & water infrastructure",
        body: "Earth and concrete dams, reservoirs, spillways and irrigation works built for water security and design life.",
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
      "Roads & highways",
      "Dams & reservoirs",
      "Bridge structures",
      "Dry port infrastructure",
      "University campus",
      "Institutional buildings",
      "Mixed-use real estate",
    ],
    image: "/images/hero-infrastructure.jpg",
    imageAlt:
      "A highway bridge under construction across a green East African valley at sunrise",
    figure: {
      value: "Grade I",
      label: "General contractor licence, Ethiopia — roads, bridges, public buildings and real estate.",
    },
    surface: "limestone",
    cta: { label: "Inquire about a construction project", href: "#contact" },
  },
  {
    id: "financing",
    number: "06",
    title: "Project Financing & Consultancy",
    short:
      "Feasibility, financial structuring and capital mobilisation, from concept note to financial close.",
    headline: "The gap between a sound idea and a financeable one.",
    intro:
      "Projects rarely fail on engineering. They fail between a good idea and a bankable one. We work in that gap: testing feasibility, structuring the mandate, assembling the financing and then staying through construction as the delivery partner. Capital is arranged across three horizons — long, medium and short term, the shortest of them covering the three to twelve months a contract spends between award and settlement.",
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
    termsHeading: "Three financing horizons",
    terms: [
      {
        label: "Short term",
        title: "3–12 months",
        body: "Working capital, mobilisation and trade finance: bridging the gap between award and first payment, and between shipment and settlement.",
      },
      {
        label: "Medium term",
        title: "The delivery programme",
        body: "Facilities sized to the construction programme and repaid from interim certificates or off-take as they fall due.",
      },
      {
        label: "Long term",
        title: "The life of the asset",
        body: "Infrastructure and estate capital repaid over the asset’s operating life, structured with long-tenor lenders and development financiers.",
      },
    ],
    image: "/images/service-financing.jpg",
    imageAlt:
      "Engineers and financiers reviewing site drawings and cost models around a table",
    figure: {
      value: "Finance + build",
      label: "One accountable counterparty from the business case to handover.",
    },
    surface: "dark",
    cta: { label: "Discuss project financing", href: "#contact" },
  },
  {
    id: "agro",
    number: "07",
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
      "Aerial view of an irrigated agricultural estate in the Ethiopian highlands",
    figure: {
      value: "≈62,000 ha",
      label: "Land under agro development across four Ethiopian estates.",
      note:
        "Client to confirm: 1,000 ha Mizan + 6,000 ha Gambela + 10,000 ha Somali + ~45,000 ha Somali/Afar.",
    },
    surface: "chalk",
    cta: { label: "Explore agro opportunities", href: "#contact" },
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
    title: "Five capabilities, one contract",
    body: "Study, import and export, construction, financing and agro-industry sit in the same group. Fewer counterparties, one chain of accountability from business case to delivered works.",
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
